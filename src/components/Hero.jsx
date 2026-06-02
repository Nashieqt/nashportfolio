import pfp from "../assets/pfp.jpg";

function Hero() {
  return (
    <section className="hero card" id="hero">

      <img src={pfp} alt="Profile" />

      <div className="hero-content">

        <p className="tag">
          ASPIRING IT PROFESSIONAL
        </p>

        <h1>
          Nash Justin <span>Olavario</span>
        </h1>

        <div className="stats">

          <div className="stat-box">
            <small>ROLE</small>
            <p>Frontend Beginner</p>
          </div>

          <div className="stat-box">
            <small>FOCUS</small>
            <p>Programming & Tech</p>
          </div>

          <div className="stat-box">
            <small>LOCATION</small>
            <p>Caloocan City</p>
          </div>

          <div className="stat-box">
            <small>STATUS</small>
            <p>Available for Growth</p>
          </div>

        </div>

        <p className="description">
          An aspiring IT student passionate about programming,
          technology, gaming and creating modern digital experiences.
        </p>

      </div>

    </section>
  );
}

export default Hero;