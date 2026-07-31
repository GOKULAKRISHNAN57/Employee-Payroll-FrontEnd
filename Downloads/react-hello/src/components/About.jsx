function InfoCard({ title, description }) {
  return (
    <div className="info-card">
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  )
}

function About() {
  const cards = [
    { title: 'Our Mission', description: 'To teach React fundamentals through hands-on practice.' },
    { title: 'Our Vision', description: 'Build confident frontend developers.' },
    { title: 'Our Values', description: 'Simplicity, clarity, and consistency.' },
  ]

  return (
    <div className="about">
      <h1>About Us</h1>
      <p>This page demonstrates reusable React components using props.</p>

      <div className="card-grid">
        {cards.map((card, index) => (
          <InfoCard key={index} title={card.title} description={card.description} />
        ))}
      </div>
    </div>
  )
}

export default About
