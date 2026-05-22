package com.lumenor.solariq.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.lumenor.solariq.dto.LocationResultDTO;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Service
public class LocationService {

    private static final Logger log = LoggerFactory.getLogger(LocationService.class);
    private static final String NOMINATIM = "https://nominatim.openstreetmap.org";
    private static final String USER_AGENT = "LumenorSolarIQ/1.0 (solar-feasibility-app)";

    private static final Set<String> SUPPORTED_STATES = Set.of(
            "Telangana", "Andhra Pradesh", "Karnataka", "Tamil Nadu", "Kerala",
            "Maharashtra", "Gujarat", "Rajasthan", "Delhi", "Uttar Pradesh"
    );

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper mapper = new ObjectMapper();

    public List<LocationResultDTO> search(String query) {
        if (query == null || query.trim().length() < 2) {
            return List.of();
        }
        String url = UriComponentsBuilder.fromHttpUrl(NOMINATIM + "/search")
                .queryParam("q", query.trim())
                .queryParam("format", "json")
                .queryParam("addressdetails", 1)
                .queryParam("countrycodes", "in")
                .queryParam("limit", 8)
                .build()
                .toUriString();
        JsonNode results = fetchJson(url);
        List<LocationResultDTO> out = new ArrayList<>();
        if (results != null && results.isArray()) {
            for (JsonNode node : results) {
                LocationResultDTO dto = fromNominatim(node);
                if (dto.getCity() != null && !dto.getCity().isBlank()) {
                    out.add(dto);
                }
            }
        }
        return out;
    }

    public LocationResultDTO reverse(double lat, double lon) {
        String url = UriComponentsBuilder.fromHttpUrl(NOMINATIM + "/reverse")
                .queryParam("lat", lat)
                .queryParam("lon", lon)
                .queryParam("format", "json")
                .queryParam("addressdetails", 1)
                .build()
                .toUriString();
        JsonNode node = fetchJson(url);
        if (node == null || node.isMissingNode()) {
            throw new IllegalArgumentException("Could not resolve location for coordinates");
        }
        return fromNominatim(node);
    }

    private JsonNode fetchJson(String url) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent", USER_AGENT);
            headers.set("Accept-Language", "en");
            HttpEntity<Void> entity = new HttpEntity<>(headers);
            ResponseEntity<String> resp = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
            return mapper.readTree(resp.getBody());
        } catch (Exception e) {
            log.warn("Nominatim request failed: {}", e.getMessage());
            return null;
        }
    }

    private LocationResultDTO fromNominatim(JsonNode node) {
        JsonNode address = node.path("address");
        String city = firstNonBlank(
                text(address, "city"),
                text(address, "town"),
                text(address, "village"),
                text(address, "suburb"),
                text(address, "county"),
                text(address, "state_district")
        );
        String state = mapState(text(address, "state"));
        double lat = node.path("lat").asDouble(0);
        double lon = node.path("lon").asDouble(0);
        String display = node.path("display_name").asText("");
        if (display.isBlank() && city != null) {
            display = city + (state != null ? ", " + state : "");
        }
        String suggestedArea = inferAreaType(address, city);
        return new LocationResultDTO(city, state, display, lat, lon, suggestedArea);
    }

    private String inferAreaType(JsonNode address, String city) {
        if (address.has("city") || address.has("state_district")) {
            String state = text(address, "state");
            if (state != null && (state.contains("Delhi") || state.contains("Mumbai")
                    || state.contains("Bengaluru") || state.contains("Bangalore")
                    || state.contains("Hyderabad") || state.contains("Chennai")
                    || state.contains("Kolkata") || state.contains("Pune"))) {
                return "metro";
            }
            return "urban";
        }
        if (address.has("town")) {
            return "semi_urban";
        }
        if (address.has("village") || address.has("hamlet")) {
            return "rural";
        }
        if (city != null) {
            long popHint = city.length();
            if (popHint > 12) return "metro";
        }
        return "semi_urban";
    }

    private String mapState(String raw) {
        if (raw == null || raw.isBlank()) return "Telangana";
        String normalized = raw.trim();
        if (normalized.contains("Telangana")) return "Telangana";
        if (normalized.contains("Andhra")) return "Andhra Pradesh";
        if (normalized.contains("Karnataka")) return "Karnataka";
        if (normalized.contains("Tamil")) return "Tamil Nadu";
        if (normalized.contains("Kerala")) return "Kerala";
        if (normalized.contains("Maharashtra")) return "Maharashtra";
        if (normalized.contains("Gujarat")) return "Gujarat";
        if (normalized.contains("Rajasthan")) return "Rajasthan";
        if (normalized.contains("Delhi")) return "Delhi";
        if (normalized.contains("Uttar")) return "Uttar Pradesh";
        for (String s : SUPPORTED_STATES) {
            if (s.equalsIgnoreCase(normalized)) return s;
        }
        return "Telangana";
    }

    private String text(JsonNode address, String key) {
        if (!address.has(key)) return null;
        String v = address.get(key).asText();
        return v.isBlank() ? null : v;
    }

    private String firstNonBlank(String... values) {
        for (String v : values) {
            if (v != null && !v.isBlank()) return v;
        }
        return null;
    }
}
