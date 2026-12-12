import Image from "next/image";

export default function Home() {
  return (
    <main id="top">
      <section className="hero">
        <div className="hero-text">
          <h1>Hi, I'm Goher Ali.</h1>
          <p>I am studying Computer Science at Concordia University in Montreal, Canada.
            I like making automation tools and using them in my hobbies like biking and livestreaming.
            I'm looking to gain experience with AI / Data / Software Engineering.</p>
          <a className="button" href="#contact">Stalk me</a>
        </div>

        <div className="headshot">
          <img src="/headshot.jpg" alt="Image of me"/>
        </div>
      </section>

      <section id="education">
        <h2>Education</h2>

        <article className="entry">
          <div className="entry-head">
            <h3>Concordia University</h3>
            <span className="dates">September 2024 – Present</span>
          </div>
          <p className="sub">Bachelor of Computer Science</p>
          <ul>
            <li>Competitive Programming, AI, OOP, Data Structures and Algorithms</li>
            <li>Member of Girls Who Code McGill</li>
          </ul>
        </article>

        <article className="entry">
          <div className="entry-head">
            <h3>Dawson College</h3>
            <span className="dates">2019 – 2022</span>
          </div>
          <p className="sub">Pure and Applied Science</p>
          <ul>
            <li>I survived COVID-19 and Zoom lectures.</li>
          </ul>
        </article>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="grid">

          
          <article className="card">
            <h3>AI Sales Agent</h3>
            <p>I built a sales agent that skims Outlook inboxes, finds and alerts relevant sales mail to the team.</p>
            <p className="tags">Microsoft Graph API, Qwen 3.5:9b, Node.js, Python</p>
            <a href="https://github.com/">Private repo...</a>
          </article>

        </div>
      </section>

      <section id="resume">
        <h2>Resume</h2>
        <a className="button" href="/resume.pdf" target="_blank">View</a>
      </section>

      <section id="contact">
        <h2>Contact me</h2>
        <p>Have an opportunity or just want to say hi? My inbox is open.</p>
        <ul className="links">
          <li><a href="mailto:gsyed2020@gmail.com">Email</a></li>
          <li><a href="https://www.linkedin.com/in/goher-ali-syed/" target="_blank">LinkedIn</a></li>
          <li><a href="https://github.com/gohgodude" target="_blank">GitHub</a></li>
        </ul>
      </section>

    </main>
  );
}
