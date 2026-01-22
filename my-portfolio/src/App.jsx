import { useMemo, useRef } from "react";
import ProgressiveImage from "./components/PrograssiveImage.jsx";
import Projects from "./components/Projects.jsx";

import profileBig from "./assets/profile.jpg";
import profileSmall from "./assets/profileSmall.jpg";

// Project preview images
import p1 from "./assets/project1.png";
import p2 from "./assets/project2.jpg";
import p3 from "./assets/project3.png";
import p4 from "./assets/project4.png";
import p5 from "./assets/project5.png";

export default function App() {
  const aboutRef = useRef(null);
  const skillRef = useRef(null);
  const projectRef = useRef(null);
  const contactRef = useRef(null);

  const projects = useMemo(
    () => [
      {
        id: "smart-dorm",
        title: "Smart Dorm Management System",
        desc: "I create the user friendly interface design using Figma and developed frontend using REACT",
        color: "lavender",
        preview: { title: "Smart Dorm", images: [p1, p2] },
      },
      {
        id: "airline",
        title: "Airline Performance Dashboard",
        desc: "I create the user friendly interface design using Figma and developed frontend using REACT",
        color: "pink",
        preview: { title: "Airline Performance", images: [p3] },
      },
      {
        id: "markerhub",
        title: "Markerhub Myanmar Website",
        desc: "I create the user friendly interface design using Figma.",
        color: "yellow",
        preview: { title: "Markerhub", images: [p4] },
      },
      {
        id: "skillbridge",
        title: "SkillBridge Website",
        desc: "I create the user friendly interface design using Figma and developed using REACT",
        color: "sky",
        preview: { title: "SkillBridge", images: [p5] },
      },
      {
        id: "safari",
        title: "Safari Website and Safari App",
        desc: "I create the user friendly interface design using Figma and developed using REACT",
        color: "mint",
        preview: { title: "Safari", images: [p2] },
      },
    ],
    []
  );

  function scrollTo(ref) {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="page">
      {/* Top nav */}
      <header className="topbar">
        <nav className="nav">
          <button onClick={() => scrollTo(aboutRef)} className="navLink">About</button>
          <button onClick={() => scrollTo(skillRef)} className="navLink">Skill</button>
          <button onClick={() => scrollTo(projectRef)} className="navLink">Project</button>
          <button onClick={() => scrollTo(contactRef)} className="navLink">Contact</button>
        </nav>
      </header>

      {/* ABOUT */}
      <section ref={aboutRef} className="section about">
        <div className="wrap">
          <div className="aboutGrid">
            <div className="aboutLeft">
              <h1 className="hello">Hi!</h1>
              <h2 className="headline">I am Web developer and Designer</h2>
              <p className="subtext">
                I’m a Web Developer focused on crafting modern, responsive, and user-centered digital experiences.
              </p>
            </div>

            <div className="aboutRight">
              <div className="profileBlock">
                <div className="profilePhotoWrap">
                  <ProgressiveImage
                    className="profilePhoto"
                    src={profileBig}
                    placeholder={profileSmall}
                    alt="Profile"
                  />
                  <div className="profileFade" aria-hidden="true" />
                </div>

                <div className="profileMeta">
                  <div className="nameLine">Yoon Shwe Aein</div>
                  <div className="metaRight">
                    <div className="metaText">Mandalay, Myanmar</div>
                    <div className="metaText">yoonshweaeinpol@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education + Pie */}
          <div className="eduRow">
            <div className="pieCard" aria-hidden="true">
              <div className="pie">
                <div className="pieTop">Developer</div>
                <div className="pieBottom">Designer</div>
              </div>
            </div>

            <div className="eduCard">
              <div className="eduHead">
                <h3 className="secTitle">My Educations</h3>
                <div className="eduDate">(2022-present)</div>
              </div>

              <div className="eduLines">
                <div className="eduBold">Myanmar Institute of Information Technology</div>
                <div className="eduBold">BE in Computer Science and Engineering</div>
                <div className="eduRule" />
                <div className="eduSmall">University Student (fourth year)</div>
              </div>
            </div>
          </div>

          {/* What can I do */}
          <div className="serviceBlock">
            <h3 className="serviceTitle">What can I do for you?</h3>
            <div className="serviceRow">
              <div className="pill">Graphic<br />Design</div>
              <div className="pill pillFill">web design</div>
              <div className="pill">App design</div>
              <div className="pill pillFill">Development</div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section ref={skillRef} className="section skills">
        <div className="wrap">
          <h3 className="secTitle bigTop">Language Skills</h3>

          <div className="langList">
            <LangRow label="Myanmar" value={100} />
            <LangRow label="English" value={70} />
            <LangRow label="Chinese" value={40} />
          </div>

          <h3 className="secTitle softTitle">Soft skills</h3>
          <div className="softRow">
            <SoftDot text="communication" />
            <SoftDot text="Team work" />
            <SoftDot text="Problem Solving" />
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section ref={projectRef} className="section projects">
        <div className="wrap">
          <h3 className="secTitle bigTop">My Projects</h3>
          <Projects items={projects} />
        </div>
      </section>

      {/* CONTACT */}
      <section ref={contactRef} className="section contact">
        <div className="wrap">
          <h3 className="secTitle bigTop">Please Contact me</h3>

          <div className="contactGrid3">
            <a className="contactCard blue" href="https://www.facebook.com/yoon.shwe.aein" target="_blank" rel="noopener noreferrer">
              <div className="icon">f</div>
              <div className="contactText">@Yoon Shwe Aein</div>
            </a>

            <a className="contactCard insta" href="https://www.instagram.com/aein_3437" target="_blank" rel="noopener noreferrer">
              <div className="icon">⌁</div>
              <div className="contactText">@Aein_3437</div>
            </a>

            <a className="contactCard linked" href="https://www.linkedin.com/in/yoon-shwe-aein" target="_blank" rel="noopener noreferrer">
              <div className="icon">in</div>
              <div className="contactText">@Yoon Shwe Aein</div>
            </a>
          </div>

          <a className="contactWide mail" href="mailto:yoonshweaeinpol@gmail.com">
            <div className="miniIcon">M</div>
            <div className="wideText">yoonshweaeinpol@gmail.com</div>
          </a>

          <div className="contactGrid2">
            <a className="contactWide gray" href="tel:+959667233540">
              <div className="miniIcon">☎</div>
              <div className="wideText">+959 667233540</div>
            </a>

            <a className="contactWide gray" href="https://www.google.com/maps/place/Pyin+Oo+Lwin" target="_blank" rel="noopener noreferrer">
              <div className="miniIcon">⌂</div>
              <div className="wideText">Pyin Oo Lwin, Myanmar</div>
            </a>
          </div>

          <div className="contactGrid2 bottom">
            <a className="contactWide dark" href="https://github.com/yoonshweaein" target="_blank" rel="noopener noreferrer">
              <div className="miniIcon">⌁</div>
              <div className="wideText">@yoonshweaein</div>
            </a>

            <a className="contactWide red" href="https://www.pinterest.com/yoonshweaein" target="_blank" rel="noopener noreferrer">
              <div className="miniIcon">P</div>
              <div className="wideText">@yoonshweaein</div>
            </a>
          </div>

          <footer className="footer">
            <div>Let’s work together — I’m open to UI/UX and Frontend opportunities.</div>
            <div>📧 yoonshweaeinpol@gmail.com</div>
            <div>© 2025 Yoon Shwe Aein. All rights reserved.</div>
          </footer>
        </div>
      </section>
    </div>
  );
}

function LangRow({ label, value }) {
  return (
    <div className="langRow">
      <div className="langLabel">{label}</div>
      <div className="barTrack">
        <div className="barFill" style={{ width: `${value}%` }} />
      </div>
      <div className="langValue">{value}%</div>
    </div>
  );
}

function SoftDot({ text }) {
  return (
    <div className="softItem">
      <span className="dot" />
      <span className="softText">{text}</span>
    </div>
  );
}
