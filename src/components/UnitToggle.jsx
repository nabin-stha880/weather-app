export default function UnitToggle({ unit, onChange }) {
  return <div className="unit-toggle" aria-label="Temperature unit"><button type="button" className={unit === 'C' ? 'active' : ''} aria-pressed={unit === 'C'} onClick={() => onChange('C')}>°C</button><button type="button" className={unit === 'F' ? 'active' : ''} aria-pressed={unit === 'F'} onClick={() => onChange('F')}>°F</button></div>;
}
