import DigitalTwinChat from "@/components/DigitalTwinChat";

const careerTimeline = [
  {
    role: "Enterprise Architect",
    company: "Wells Fargo",
    period: "2022 - Present",
    location: "Singapore",
  },
  {
    role: "Vice President",
    company: "DBS Bank",
    period: "2021 - 2022",
    location: "Singapore",
  },
  {
    role: "Vice President",
    company: "J.P. Morgan",
    period: "2013 - 2021",
    location: "Singapore",
  },
  {
    role: "Technical Lead",
    company: "Credit Suisse",
    period: "2011 - 2013",
    location: "Singapore",
  },
  {
    role: "Senior Software Engineer",
    company: "Barclays Capital / J.P. Morgan / Capgemini / Proteans",
    period: "2005 - 2011",
    location: "India & Singapore",
  },
];

const highlights = [
  "Directed enterprise modernization initiatives while safeguarding business continuity.",
  "Led monolith-to-microservices transformations and greenfield platform design.",
  "Built cloud migration strategies that accelerated engineering velocity and resilience.",
  "Enabled DevOps and Agile adoption across teams to improve delivery predictability.",
];

const certifications = [
  "Microsoft Certified: Azure Fundamentals",
  "The Open Group Certified: ArchiMate 3 Practitioner",
  "AFRM (Risk Management)",
  "Google Cloud Digital Leader",
];

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <div className="heroGlow" aria-hidden />
        <p className="eyebrow">APAC Regional Technology Architect Lead</p>
        <h1>
          Vinit Kumar
          <span>Enterprise Meets Edgy</span>
        </h1>
        <p className="heroCopy">
          I architect modern enterprise technology that balances bold innovation with robust governance,
          helping organizations migrate, modernize, and scale with confidence.
        </p>
        <div className="ctaRow">
          <a href="mailto:veenu43@gmail.com" className="btn btnPrimary">
            Contact
          </a>
          <a
            href="https://www.linkedin.com/in/vinitxkumar"
            target="_blank"
            rel="noreferrer"
            className="btn btnGhost"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <section className="panel">
        <h2>About Me</h2>
        <p>
          Passionate technologist and innovation leader with deep experience in software engineering,
          enterprise architecture, and digital transformation. I partner with leadership teams to convert
          strategic vision into executable roadmaps, retire technical debt, and establish future-ready
          platforms.
        </p>
        <div className="grid">
          {highlights.map((item) => (
            <article className="card" key={item}>
              {item}
            </article>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Career Journey</h2>
        <div className="timeline">
          {careerTimeline.map((item) => (
            <div className="timelineItem" key={`${item.company}-${item.role}`}>
              <p className="timelinePeriod">{item.period}</p>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
              <p className="timelineLocation">{item.location}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h2>Certifications & Education</h2>
        <div className="split">
          <div>
            <h3>Certifications</h3>
            <ul>
              {certifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Education</h3>
            <ul>
              <li>Master of Technology (MTech), National University of Singapore</li>
              <li>AFRM, Indian Institute of Management Bangalore</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="panel portfolioPanel">
        <h2>Portfolio (Future Ready)</h2>
        <p>
          This section is intentionally designed as an expandable showcase for upcoming case studies,
          architecture blueprints, and transformation playbooks.
        </p>
        <div className="portfolioPlaceholder">
          <p>Case study cards, technical blogs, and speaking highlights will be added here.</p>
        </div>
      </section>

      <DigitalTwinChat />
    </main>
  );
}
