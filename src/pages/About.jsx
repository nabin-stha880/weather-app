export default function About() {
  return (
    <section className="content-page container">
      <p className="eyebrow">About Skycast</p>
      <h1>Simple weather for everyday plans.</h1>
      <p className="lead">Skycast gives you current weather conditions for selected cities, so checking the temperature and humidity takes only a moment.</p>
      <div className="info-card">
        <h2>Built for clarity</h2>
        <p>This client-side app uses React, React Router, and JavaScript. It receives live conditions through a REST API and remembers your temperature preference with Local Storage.</p>
      </div>
    </section>
  );
}
