const technologies = [
  "AWS", "Google Cloud", "Microsoft Azure", "Kubernetes", "Docker",
  "Terraform", "AWS CDK", "GitHub Actions", "React", "Node.js",
  "Python", "PostgreSQL", "Databricks", "Apache Airflow", "Istio", "Prometheus"
];

const LogoTicker = () => {
  return (
    <div className="logo-ticker-section">
      <p className="ticker-heading">Production-tested across cloud platforms, containers, CI/CD, and modern web stacks</p>
      <div className="ticker-wrapper">
        <div className="ticker-track">
          {/* First set */}
          {technologies.map((tech, index) => (
            <div key={`tech-1-${index}`} className="ticker-item">
              <span className="ticker-logo-text">{tech}</span>
            </div>
          ))}
          {/* Duplicated for infinite scroll effect */}
          {technologies.map((tech, index) => (
            <div key={`tech-2-${index}`} className="ticker-item">
              <span className="ticker-logo-text">{tech}</span>
            </div>
          ))}
          {/* Triple for very wide screens */}
          {technologies.map((tech, index) => (
            <div key={`tech-3-${index}`} className="ticker-item">
              <span className="ticker-logo-text">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoTicker;
