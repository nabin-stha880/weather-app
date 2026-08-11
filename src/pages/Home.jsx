import { useEffect, useState } from 'react';
import UnitToggle from '../components/UnitToggle';
import WeatherCard from '../components/WeatherCard';
import { getWeather } from '../services/weatherApi';

const CITIES = ['Kathmandu', 'London', 'New York', 'Tokyo', 'Sydney'];

function WeatherSkeleton() {
  return <div className="weather-skeleton" aria-label="Loading weather" role="status"><div className="skeleton skeleton-label" /><div className="skeleton skeleton-title" /><div className="skeleton skeleton-temperature" /><div className="skeleton-grid"><div className="skeleton" /><div className="skeleton" /><div className="skeleton" /></div></div>;
}

export default function Home() {
  const [city, setCity] = useState(CITIES[0]);
  const [query, setQuery] = useState(CITIES[0]);
  const [weather, setWeather] = useState(null);
  const [unit, setUnit] = useState(() => localStorage.getItem('temperatureUnit') || 'C');
  const [status, setStatus] = useState({ loading: true, error: '' });
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setStatus({ loading: true, error: '' });
    getWeather(city).then((data) => { if (isCurrent) setWeather(data); }).catch((error) => {
      if (isCurrent) setWeather(null);
      if (isCurrent) setStatus({ loading: false, error: error.message });
    }).finally(() => { if (isCurrent) setStatus((current) => ({ ...current, loading: false })); });
    return () => { isCurrent = false; };
  }, [city, requestId]);

  function changeUnit(nextUnit) { setUnit(nextUnit); localStorage.setItem('temperatureUnit', nextUnit); }
  function submitSearch(event) { event.preventDefault(); const nextCity = query.trim(); if (nextCity) setCity(nextCity); }
  function selectCity(nextCity) { setQuery(nextCity); setCity(nextCity); }

  return <section className="dashboard container">
    <div className="dashboard-intro"><div className="hero-copy"><p className="eyebrow"><span />Your personal forecast</p><h1>Find your<br /><em>perfect sky.</em></h1><p>A calm, detailed view of the atmosphere around you—wherever the day leads.</p></div><div className="today-stamp"><span>Today’s outlook</span><strong>{new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date())}</strong></div></div>
    <div className="weather-toolbar"><form className="search-form" onSubmit={submitSearch}><label className="sr-only" htmlFor="city-search">Search for a city</label><span className="search-icon" aria-hidden="true">⌕</span><input id="city-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a city or airport" />{query && <button className="clear-search" type="button" aria-label="Clear city search" onClick={() => setQuery('')}>×</button>}<button className="search-button" type="submit" disabled={status.loading}>View weather <span>→</span></button></form><UnitToggle unit={unit} onChange={changeUnit} /></div>
    <div className="quick-cities" aria-label="Popular cities"><span>Explore</span>{CITIES.map((cityName) => <button className={city === cityName ? 'selected' : ''} key={cityName} type="button" onClick={() => selectCity(cityName)}>{cityName}</button>)}</div>
    {status.loading && <WeatherSkeleton />}
    {status.error && <div className="error-state" role="alert"><span aria-hidden="true">!</span><div><strong>Unable to load weather</strong><p>{status.error}</p></div><button type="button" onClick={() => setRequestId((id) => id + 1)}>Try again</button></div>}
    {weather && !status.loading && <WeatherCard weather={weather} unit={unit} />}
  </section>;
}
