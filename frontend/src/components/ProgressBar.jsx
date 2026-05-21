export default function ProgressBar({ currentStep, totalSteps }) {
  const segments = Array.from({ length: totalSteps }, (_, i) => i + 1);
  return (
    <div data-testid="progress-bar" style={{ margin: '16px 0 28px' }}>
      <div style={{ display: 'flex', gap: 6 }}>
        {segments.map((n) => {
          let bg = '#e2e8e6';
          if (n < currentStep) bg = '#1f7a4d';
          else if (n === currentStep) bg = '#f4b324';
          return (
            <div
              key={n}
              data-step={n}
              data-active={n === currentStep ? 'true' : 'false'}
              data-complete={n < currentStep ? 'true' : 'false'}
              style={{
                flex: 1,
                height: 8,
                background: bg,
                borderRadius: 4,
                transition: 'background 200ms ease',
              }}
            />
          );
        })}
      </div>
      <div style={{ fontSize: 13, color: '#6e6e6e', marginTop: 8 }}>
        Step {currentStep} of {totalSteps}
      </div>
    </div>
  );
}
