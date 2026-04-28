import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";

const skills = [
  "Java",
  "Spring Boot",
  "React",
  "REST APIs",
  "Microservices",
  "SQL",
  "MongoDB",
  "Docker",
  "System Design",
  "Agile"
];

const projects = [
  {
    title: "MuscleMatrix",
    desc: "Interactive fitness web app with personalized workout flows, exercise discovery, and API-powered data."
  },
  {
    title: "Servicure",
    desc: "Healthcare platform for bed/appointment booking, ambulance request, and patient record workflows."
  }
];

const experience = [
  {
    role: "Software Engineer",
    org: "Volkswagen Group Digital Solutions India",
    time: "Oct 2024 - Present",
    points: [
      "Working on enterprise systems for Scania with focus on quality, reliability, and release support.",
      "Contributing across SDLC including requirement analysis, testing, defect tracking, and production readiness.",
      "Reviewing Java and API data flows with cross-functional teams for robust delivery."
    ]
  },
  {
    role: "Software Engineer Intern",
    org: "Jalan Technology Consulting",
    time: "May 2024 - Sep 2024",
    points: [
      "Built scalable backend APIs and dynamic frontend features for MERN applications.",
      "Designed modular object-oriented components and optimized database operations.",
      "Collaborated in Agile cycles to deliver high-quality full-stack modules."
    ]
  }
];

function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 4, 3]} intensity={1.3} color="#79f1d3" />
      <pointLight position={[-3, -2, 2]} intensity={1.1} color="#ff9d5c" />
      <Float speed={1.6} rotationIntensity={1.3} floatIntensity={1}>
        <mesh>
          <torusKnotGeometry args={[1.1, 0.34, 220, 24]} />
          <MeshDistortMaterial
            color="#72ffe2"
            roughness={0.12}
            metalness={0.2}
            distort={0.25}
            speed={1.2}
          />
        </mesh>
      </Float>
      <mesh rotation={[1.05, 0.4, 0]}>
        <torusGeometry args={[1.9, 0.045, 16, 100]} />
        <meshStandardMaterial color="#ff9d5c" emissive="#73340f" emissiveIntensity={0.8} />
      </mesh>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.9} />
    </Canvas>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="logo">VR</div>
        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="layout">
        <section className="hero">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Software Engineer · Java Full Stack</p>
            <h1>Vaibhav Rajput</h1>
            <p>
              Building enterprise-grade systems with clean architecture, reliable APIs, and standout user experiences.
            </p>
            <div className="cta-row">
              <a className="btn primary" href="mailto:vaibhavr1406@gmail.com">Let&apos;s Connect</a>
              <a className="btn ghost" href="https://github.com/VaibhavRajput884" target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <div className="meta-row">
              <span>Pune, India</span>
              <span>+91 7505539410</span>
              <span>VIT Bhopal · CSE 2024</span>
            </div>
          </motion.div>
          <div className="hero-visual">
            <Hero3D />
          </div>
        </section>

        <section id="about" className="panel">
          <h2>About Me</h2>
          <p>
            I currently work at Volkswagen Group Digital Solutions India, supporting enterprise platforms through testing,
            defect analysis, API validation, and release stabilization. My engineering style blends backend rigor with
            polished, high-clarity frontends.
          </p>
          <div className="chips">
            {skills.map((skill) => <span key={skill}>{skill}</span>)}
          </div>
        </section>

        <section id="experience" className="grid two-col">
          <article className="panel">
            <h2>Experience</h2>
            {experience.map((item) => (
              <div className="timeline-item" key={item.role}>
                <p className="time">{item.time}</p>
                <h3>{item.role} · {item.org}</h3>
                <ul>
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </article>

          <article className="panel">
            <h2>Highlights</h2>
            <ul className="highlight-list">
              <li>Innovation Award Winner at Volkswagen Group Digital Solutions India</li>
              <li>TOSCA Certified Automation Specialist AS1 & AS2</li>
              <li>Full Stack Web Development Bootcamp (Udemy)</li>
              <li>SAP Functional Module Fundamentals</li>
              <li>Event Coordinator, University Club</li>
            </ul>
          </article>
        </section>

        <section id="projects" className="panel">
          <h2>Featured Projects</h2>
          <div className="grid projects">
            {projects.map((project) => (
              <motion.article
                key={project.title}
                className="project-card"
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="contact" className="panel center">
          <h2>Ready To Build</h2>
          <p>Open to strong software engineering collaborations and product-focused full stack opportunities.</p>
          <div className="cta-row center-row">
            <a className="btn primary" href="mailto:vaibhavr1406@gmail.com">vaibhavr1406@gmail.com</a>
            <a className="btn ghost" href="https://www.linkedin.com/in/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>
      </main>
    </div>
  );
}
