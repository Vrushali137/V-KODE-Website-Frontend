import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <div className="hero-content">
          <span className="hero-category">Enterprise</span>

          <h1>
            Top Web, App, AI &
            <br />
            Software Development
            <br />
            Company Trusted by
            <br />
            95% of CEOs
          </h1>

          <p>
            As a top custom software development company,
            <br />
            we turn your vision into powerful web, mobile,
            <br />
            and AI-driven digital solutions.
          </p>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="/images/hero-team.jpg"
          alt="Team working together"
        />
      </div>

      <div className="floating-actions">
        <button className="rfp-button">
          <span>Submit RFP</span>
          <span className="rfp-arrow">↗</span>
        </button>

        <button className="theme-button" aria-label="Change theme">
          ☼
        </button>

        <button className="chat-button" aria-label="Open chat">
          <span>▣</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;