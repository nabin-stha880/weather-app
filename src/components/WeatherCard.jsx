function formatTemperature(celsius, unit) { const value = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius; return `${Math.round(value)}°`; }
function formatWind(speed) { return `${Math.round(speed * 3.6)} km/h`; }

export default function WeatherCard({ weather, unit }) {
  const condition = weather.weather[0];
  const country = weather.sys?.country;
  const metrics = [
    { icon: '◉', label: 'Humidity', value: `${weather.main.humidity}%`, detail: weather.main.humidity > 70 ? 'Quite humid' : 'Comfortable air' },
    { icon: '◌', label: 'Feels like', value: formatTemperature(weather.main.feels_like, unit), detail: 'Perceived temperature' },
    { icon: '↗', label: 'Wind', value: formatWind(weather.wind.speed), detail: weather.wind.deg !== undefined ? `${weather.wind.deg}° direction` : 'Current wind speed' },
    { icon: '◍', label: 'Pressure', value: `${weather.main.pressure} hPa`, detail: 'Atmospheric pressure' },
  ];
  return <div className="weather-layout"><article className={`weather-card condition-${condition.main.toLowerCase()}`} aria-live="polite"><div className="weather-card-top"><div><p className="eyebrow">Right now</p><h2>{weather.name}{country && <><span>,</span> {country}</>}</h2><p className="condition"><span className="condition-dot" />{condition.description}</p></div><div className="weather-icon-wrap"><img src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`} alt={condition.main} className="weather-icon" /></div></div><div className="temperature-row"><span className="temperature">{formatTemperature(weather.main.temp, unit)}</span><span className="unit-mark">{unit}</span></div><div className="temperature-summary"><span>Feels like <strong>{formatTemperature(weather.main.feels_like, unit)}</strong></span><i /><span>High <strong>{formatTemperature(weather.main.temp_max, unit)}</strong> <b>·</b> Low <strong>{formatTemperature(weather.main.temp_min, unit)}</strong></span></div></article><section className="metrics-panel" aria-label="Weather details"><div className="metrics-heading"><p className="eyebrow">The essentials</p><h2>In the air</h2></div><div className="weather-details">{metrics.map((metric) => <div className="metric-card" key={metric.label}><span className="metric-icon" aria-hidden="true">{metric.icon}</span><p>{metric.label}</p><strong>{metric.value}</strong><small>{metric.detail}</small></div>)}</div></section></div>;
}
