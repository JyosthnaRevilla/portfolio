// src/App.js
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import Navbar from "./components/Navbar";
import exposysLogo from "./images/ExposysDataLabs.jfif";
import thermoLogo from "./images/Thermo.jpg";
import halLogo from "./images/hal.png";
import svceLogo from "./images/SVCE.jfif";

const data = {
  name: "Jyosthna Revilla",
  title: "Software Engineer",
  summary:
    "I’m a Software Engineer passionate about building automation and device-integration features for biosciences instrumentation, real-time data pipelines (NiFi, TimescaleDB) and SCADA/HMI solutions (Ignition). I love designing scalable architectures and intuitive UIs.",
  contact: {
    email: "jyosthna.revilla@gmail.com",
    linkedin: "https://www.linkedin.com/in/jyosthna-revilla-8b7bbb63/",
    github: "https://github.com/yourname",
  },
  education: {
    school: "Sri Venkateswara College of Engineering, Chennai",
    degree: "B.E. Electronics & Communication",
    years: "2019 – 2023",
    cgpa: "9.58",
  },
  skills: [
    "Java",
    "React / JavaScript",
    "Python",
    "C / C++",
    "Postgres / TimescaleDB",
    "Ignition SCADA",
    "Apache NiFi",
    "Embedded C",
    "Arduino / NodeMCU / IoT",
    "Docker / CI-CD",
  ],
  experience: [
    {
      company: "Thermo Fisher Scientific",
      role: "Software Engineer",
      location: "Hyderabad, India",
      period: "Jul 2023 – Present",
      bullets: [
        "Contributed to the Connect Control Project, automating bioscientists workflows by integrating bioreactors and Raman spectrometers to enable real-time analyte monitoring and nutrient control.",
        "Developed device communication modules in Java and integrated Raman spectral data via REST APIs with the prediction engine (Eigen Vector Interpreter) to automate cell culture adjustments.",
        "Designed and implemented Ignition SCADA & HMI dashboards for real-time visualization, device monitoring, and control, with data storage in PostgreSQL and TimescaleDB.",
        "Configured Apache NiFi pipelines to route Ignition tag data into TimescaleDB, enabling efficient time-series processing, advanced visualization, and predictive analytics.",
      ],
    },
    {
      company: "Hindustan Aeronautics Limited (ARDC)",
      role: "Intern, Aircraft Research and Design Centre",
      location: "Bangalore, India",
      period: "Mar 2023 – Apr 2023",
      bullets: [
        "Completed a 6-week internship on Sensor Data Management for UAV, focusing on bus controller–remote terminal communication over Ethernet.",
        "Developed simulated client–server software in Visual C++ with socket programming, including GUI applications for both master and remote terminals.",
        "Applied Software Development Life Cycle (V-Model) principles and created UML diagrams (use case, sequence, class) using IBM Rhapsody.",
        "Gained hands-on experience in software testing with LDRA tools (Test Bed, TB Vision, TB Run).",
      ],
    },
    {
      company: "Exposys Data Labs",
      role: "Project Intern",
      location: "Remote",
      period: "Mar 2021 – Jun 2021",
      bullets: [
        "Designed a communication system for people with disabilities by converting text input into light signals using the Morse code technique.",
        "Implemented encryption and decryption of Morse code with Arduino LED, enabling real-time flashlight-based communication.",
      ],
    },
  ],
  projects: [
    {
      title: "Speech Controlled Wheelchair",
      tech: "Python, Raspberry Pi, Motor Drivers, Ultrasonic Sensors",
      desc: [
        "Designed an assistive mobility system enabling voice-controlled navigation with obstacle avoidance for physically impaired individuals.",
        "Developed software in Python on Raspberry Pi, integrating motor drivers, encoders, ultrasonic sensors, and speech recognition libraries.",
      ],
      link: "#",
    },
    {
      title: "IoT Based Home Alert System",
      tech: "Arduino, NodeMCU, Sensors, C++",
      desc: [
        "Built a safety monitoring system using Temperature, Smoke, LPG, and Flame sensors with Arduino for real-time detection of fire/gas hazards.",
        "Transmitted data via NodeMCU to a cloud dashboard, enabling remote monitoring and quick action by rescue teams.",
      ],
      link: "#",
    },
    {
      title: "Multisensor Utility Clothing for Miners",
      tech: "LoRa, Gas Sensors, Arduino, Embedded C, JavaScript",
      desc: [
        "Designed wearable clothing embedded with gas sensors to detect poisonous gases in underground mining environments.",
        "Enabled long-range communication with LoRa and displayed sensed values on a dashboard for ground-station monitoring.",
      ],
      link: "#",
    },
    {
      title: "YouTube Clone",
      tech: "HTML, CSS",
      desc: [
        "Built a responsive front-end clone of YouTube with layouts for homepage, video player, and sidebar navigation.",
        "Applied CSS for styling, flexbox/grid for alignment, and media queries for cross-device compatibility.",
      ],
      link: "#",
    },
    {
      title: "Amazon Website Clone",
      tech: "JavaScript, HTML, CSS",
      desc: [
        "Developed an interactive e-commerce clone of Amazon with product listings, shopping cart, and login UI.",
        "Implemented JavaScript for dynamic DOM updates, responsive navigation, and improved user experience.",
      ],
      link: "#",
    },
  ],
  achievements: [
    "1st Prize - IDEATHON (college) for Women Safety Coat",
    "Finalist - iCUBE State-level (High Blood Pressure Detection System)",
    "NPTEL Silver Elite certifications: Digital Circuits, Java, Joy of Computing in Python",
    "Finalist - Smart India Hackathon (Aug 2022)",
    "Presented paper at NCSPCN-23",
  ],
};

export default function App() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <div className="bg-white text-neutral-900 dark:bg-neutral-900 dark:text-white transition-colors duration-500">
      {/* Navbar (sticky) */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

{/* HERO SECTION */}
<section
  id="home"
  className="min-h-screen bg-gradient-to-b from-white to-neutral-100 text-neutral-900 flex flex-col md:flex-row items-center justify-center px-6 md:px-16 gap-12"
>
  {/* LEFT SIDE - Text Content */}
  <div className="flex-1 text-center md:text-left">
    <p className="text-neutral-500 mb-2 text-lg">Hello, I’m</p>
    <h1 className="text-5xl md:text-6xl font-extrabold mb-3">
      Jyosthna <span className="text-blue-600">Revilla</span>
    </h1>
    <h2 className="text-2xl md:text-3xl font-semibold text-neutral-700 mb-6">
      I’m a <span className="text-blue-500">Problem Solver</span>
    </h2>
    <p className="text-neutral-600 max-w-md leading-relaxed mb-10">
      Transforming ideas into elegant, efficient code with a passion for
      innovation and problem-solving. I love building scalable, high-performance
      software that makes an impact.
    </p>

    {/* Stats */}
    <div className="flex justify-center md:justify-start gap-10 mb-8">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-blue-600">2+</h3>
        <p className="text-sm text-neutral-600">Years Experience</p>
      </div>
      <div className="text-center">
        <h3 className="text-3xl font-bold text-blue-600">10+</h3>
        <p className="text-sm text-neutral-600">Projects Completed</p>
      </div>
      <div className="text-center">
        <h3 className="text-3xl font-bold text-blue-600">12+</h3>
        <p className="text-sm text-neutral-600">Technologies</p>
      </div>
    </div>

    {/* Social Icons */}
    <div className="flex justify-center md:justify-start gap-5 mb-8">
      {[
        { icon: "✉️", link: "mailto:jyosthna.revilla@gmail.com" },
        { icon: "📞", link: "tel:+91xxxxxxxxxx" },
        { icon: "💼", link: "https://linkedin.com/in/yourprofile" },
        { icon: "💻", link: "https://github.com/yourgithub" },
      ].map((s, i) => (
        <a
          key={i}
          href={s.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 text-lg shadow-sm transition"
        >
          {s.icon}
        </a>
      ))}
    </div>

    {/* Buttons */}
    <div className="flex flex-wrap justify-center md:justify-start gap-4">
      <a
        href="/JyosthnaRevillaResume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium shadow-md transition"
      >
        <span>⬇️</span> Download Resume
      </a>
      <a
        href="#projects"
        className="flex items-center gap-2 border border-neutral-400 hover:border-blue-500 hover:text-blue-600 px-6 py-3 rounded-full font-medium transition"
      >
        <span>➡️</span> View Portfolio
      </a>
    </div>
  </div>

  {/* RIGHT SIDE - Code Mockup */}
  <div className="flex-1 flex justify-center">
    <div className="bg-neutral-50 border border-neutral-200 shadow-lg rounded-xl p-5 w-[350px] md:w-[420px] relative">
      <div className="flex gap-2 mb-3">
        <span className="w-3 h-3 bg-red-500 rounded-full"></span>
        <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
        <span className="w-3 h-3 bg-green-500 rounded-full"></span>
      </div>
      <code className="text-sm text-neutral-800 font-mono">
        <span className="text-red-500">const</span> developer = {"{"} <br />
        &nbsp;&nbsp;<span className="text-gray-500">name:</span>{" "}
        <span className="text-yellow-600">'Jyosthna Revilla'</span>, <br />
        &nbsp;&nbsp;<span className="text-gray-500">role:</span>{" "}
        <span className="text-yellow-600">'Software Engineer'</span>, <br />
        &nbsp;&nbsp;<span className="text-gray-500">passion:</span>{" "}
        <span className="text-yellow-600">
          'Building smart, impactful solutions'
        </span>
        , <br />
        &nbsp;&nbsp;<span className="text-gray-500">skills:</span>{" "}
        <span className="text-yellow-600">
          ['Java', 'Python', 'React', 'NiFi']
        </span>
        , <br />
        &nbsp;&nbsp;<span className="text-gray-500">status:</span>{" "}
        <span className="text-yellow-600">'Open to opportunities'</span> <br />
        {"};"}
      </code>
    </div>
  </div>
</section>


{/* EDUCATION */}
<section id="education" className="bg-white dark:bg-neutral-900 py-20">
  <div className="max-w-6xl mx-auto px-6">
    {/* Header */}
    <div className="flex flex-col items-center text-center mb-12">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-blue-600 text-white p-3 rounded-full">🎓</span>
        <h3 className="text-3xl font-bold">Education</h3>
      </div>
      <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
    </div>

    {/* Timeline */}
    <div className="relative border-l-2 border-neutral-300 dark:border-neutral-700 ml-4 space-y-12">
      {/* College */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col md:flex-row items-start md:items-center md:gap-8"
      >
        {/* Dot */}
        <div className="absolute -left-[22px] w-5 h-5 bg-blue-500 border-4 border-white dark:border-neutral-900 rounded-full"></div>

        {/* Card */}
        <div className="bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-md rounded-2xl p-6 flex items-center gap-5 w-full md:w-[80%]">
          <img
            src={svceLogo}
            alt="SVCE Logo"
            className="w-14 h-14 object-contain"
          />
          <div>
            <h4 className="font-bold text-lg text-neutral-900 dark:text-white">
              Sri Venkateswara College of Engineering, Chennai
            </h4>
            <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
              Bachelor of Engineering, Electronics and Communication Engineering
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              2019 – 2023 • CGPA: 9.58 / 10
            </p>
            <p className="text-xs text-neutral-500">
              Dean’s List, Academic Excellence Awardee
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>


      {/* EXPERIENCE */}
{/* PROFESSIONAL EXPERIENCE */}
<section
  id="experience"
  className="bg-neutral-50 dark:bg-neutral-900 py-20"
>
  <div className="max-w-6xl mx-auto px-6">
    <div className="flex flex-col items-center text-center mb-12">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-blue-600 text-white p-3 rounded-full">
          💼
        </span>
        <h3 className="text-3xl font-bold">Professional Experience</h3>
      </div>
      <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
    </div>

    <div className="space-y-10">
      {/* 1️⃣ Thermo Fisher Scientific */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="grid md:grid-cols-4 gap-6 items-start"
      >
        {/* Left: Company */}
        <div className="flex flex-col items-center md:items-start md:col-span-1">
          <img
            src={thermoLogo}
            alt="Thermo Fisher Scientific"
            className="w-40 mb-4 object-contain"
          />
          <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
            Jul 2023 – Present
          </span>
        </div>

        {/* Right: Details */}
        <div className="md:col-span-3 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <h4 className="font-bold text-lg mb-2">Software Engineer</h4>
          <p className="text-sm text-neutral-500 mb-4">
            Hyderabad, India
          </p>
          <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-2 list-disc pl-5">
            <li>Contributed to the Connect Control Project, automating bioscientists’ workflows by integrating bioreactors and Raman spectrometers for real-time analyte monitoring.</li>
            <li>Developed device communication modules in Java and integrated Raman spectral data via REST APIs with the prediction engine to automate cell culture adjustments.</li>
            <li>Designed Ignition SCADA & HMI dashboards for visualization, monitoring, and control with PostgreSQL and TimescaleDB backend.</li>
            <li>Configured Apache NiFi pipelines to route Ignition tag data into TimescaleDB for time-series analytics and predictive visualization.</li>
          </ul>
        </div>
      </motion.div>

      {/* 2️⃣ Hindustan Aeronautics Limited */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid md:grid-cols-4 gap-6 items-start"
      >
        <div className="flex flex-col items-center md:items-start md:col-span-1">
          <img
            src={halLogo}
            alt="Hindustan Aeronautics Limited"
            className="w-32 mb-4 object-contain"
          />
          <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
            Mar 2023 – Apr 2023
          </span>
        </div>

        <div className="md:col-span-3 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <h4 className="font-bold text-lg mb-2">
            Intern, Aircraft Research and Design Centre (ARDC)
          </h4>
          <p className="text-sm text-neutral-500 mb-4">Bangalore, India</p>
          <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-2 list-disc pl-5">
            <li>Completed 6-week internship on Sensor Data Management for UAV communication over Ethernet.</li>
            <li>Developed simulated client–server software in Visual C++ with socket programming and GUI for master/remote terminals.</li>
            <li>Applied SDLC (V-Model) principles and created UML diagrams (use case, sequence, class) using IBM Rhapsody.</li>
            <li>Hands-on testing with LDRA tools — Test Bed, TB Vision, TB Run.</li>
          </ul>
        </div>
      </motion.div>

      {/* 3️⃣ Exposys Data Labs */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid md:grid-cols-4 gap-6 items-start"
      >
        <div className="flex flex-col items-center md:items-start md:col-span-1">
          <img
            src={exposysLogo}
            alt="Exposys Data Labs"
            className="w-24 mb-4 rounded-full object-contain"
          />
          <span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
            Mar 2021 – Jun 2021
          </span>
        </div>

        <div className="md:col-span-3 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <h4 className="font-bold text-lg mb-2">Project Intern</h4>
          <p className="text-sm text-neutral-500 mb-4">Remote</p>
          <ul className="text-sm text-neutral-700 dark:text-neutral-300 space-y-2 list-disc pl-5">
            <li>Designed a communication system for people with disabilities using Morse code conversion of text to light signals.</li>
            <li>Implemented real-time encryption/decryption of Morse code using Arduino LED, enabling flashlight-based communication.</li>
          </ul>
        </div>
      </motion.div>
    </div>
  </div>
</section>


      {/* PROJECTS */}
{/* PROJECTS */}
<section id="projects" className="bg-white dark:bg-neutral-900 py-20">
  <div className="max-w-6xl mx-auto px-6">
    {/* Header */}
    <div className="flex flex-col items-center text-center mb-12">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-blue-600 text-white p-3 rounded-full">💻</span>
        <h3 className="text-3xl font-bold">Projects</h3>
      </div>
      <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
    </div>

    {/* Cards */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          title: "Speech Controlled Wheelchair",
          date: "Jan 2023 – May 2023",
          link: "#",
          tech: ["🐍", "🔊", "🦾"],
          desc: "A voice-controlled mobility system for physically impaired individuals with ultrasonic obstacle detection and Raspberry Pi integration.",
        },
        {
          title: "IoT Based Home Alert System",
          date: "Jan 2022 – Mar 2022",
          link: "#",
          tech: ["🌐", "🔥", "📡"],
          desc: "Built a smart safety monitoring system using gas, flame, and temperature sensors with NodeMCU cloud connectivity and real-time alerts.",
        },
        {
          title: "Multisensor Utility Clothing for Miners",
          date: "Aug 2022 – Present",
          link: "#",
          tech: ["🪫", "🛰️", "🧥"],
          desc: "Developed wearable sensor-embedded clothing with LoRa-based long-range data transmission and toxic gas detection dashboard.",
        },
        {
          title: "YouTube Clone",
          date: "Dec 2021 – Feb 2022",
          link: "#",
          tech: ["💻", "🎥", "🧱"],
          desc: "Created a responsive front-end clone of YouTube using HTML and CSS with homepage, sidebar navigation, and adaptive layout.",
        },
        {
          title: "Amazon Website Clone",
          date: "Jan 2022 – Apr 2022",
          link: "#",
          tech: ["🛒", "📱", "⚙️"],
          desc: "Built an interactive Amazon-like UI with product cards, dynamic shopping cart, and responsive design using JavaScript and HTML.",
        },
      ].map((proj, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="rounded-2xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 shadow-sm hover:shadow-lg transition p-6 flex flex-col justify-between"
        >
          {/* Title */}
          <div>
            <h4 className="font-bold text-lg mb-2 text-neutral-900 dark:text-white">
              {proj.title}
            </h4>
            <div className="text-xs text-neutral-500 mb-3 flex items-center justify-between">
              <span>{proj.date}</span>
              <a
                href={proj.link}
                className="border border-neutral-400 text-neutral-700 dark:text-neutral-300 text-xs px-2 py-0.5 rounded-md hover:border-blue-500 hover:text-blue-600 transition"
              >
                GitHub
              </a>
            </div>

            {/* Tech icons */}
            <div className="flex gap-3 text-lg mb-3">
              {proj.tech.map((t, idx) => (
                <span key={idx}>{t}</span>
              ))}
            </div>

            {/* Description */}
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              {proj.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


{/* SKILLS SECTION */}
<section id="skills" className="bg-neutral-50 dark:bg-neutral-900 py-20">
  <div className="max-w-6xl mx-auto px-6">
    {/* Header */}
    <div className="flex flex-col items-center text-center mb-12">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-blue-600 text-white p-3 rounded-full">🛠️</span>
        <h3 className="text-3xl font-bold text-neutral-900 dark:text-white">
          Skills
        </h3>
      </div>
      <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
    </div>

    {/* Skill Badges */}
    <div className="flex flex-wrap justify-center gap-4">
      {[
        "Java",
        "Spring Boot",
        "Python",
        "C",
        "SQL",
        "GraphQL",
        "JavaScript",
        "HTML",
        "CSS",
        "AWS",
        "Git",
        "Docker",
        "VS Code",
        "PyCharm",
        "IntelliJ",
        "React",
        "TensorFlow",
        "PyTorch",
        "Pandas",
        "NumPy",
        "MATLAB",
        "JUnit5",
        "MongoDB",
        "Azure",
        "Postman",
        "Figma",
        "Swagger",
        "OpenAPI",
        "Jira",
        "Confluence",
        "Kubernetes",
        "SonarQube",
        "SQL Server",
        "Azure AD",
        "Log4j"
      ].map((skill, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.02 }}
          className="px-4 py-2 rounded-full bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 shadow-sm hover:shadow-md text-sm font-medium text-neutral-800 dark:text-neutral-200 flex items-center gap-2"
        >
          {/* Optional: Add icon here later */}
          {skill}
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* ACHIEVEMENTS */}
{/* ACHIEVEMENTS */}
<section id="achievements" className="bg-neutral-50 dark:bg-neutral-900 py-20">
  <div className="max-w-6xl mx-auto px-6">
    <div className="flex flex-col items-center text-center mb-10">
      <div className="flex items-center gap-2 mb-3">
        <span className="bg-blue-600 text-white p-3 rounded-full">
          🏆
        </span>
        <h3 className="text-3xl font-bold">Achievements</h3>
      </div>
      <div className="w-20 h-1 bg-blue-500 rounded-full"></div>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          title: "1st Prize - IDEATHON (Women Safety Coat)",
          desc: "Won first place for designing an IoT-based wearable safety coat for women.",
          icon: "🏅",
        },
        {
          title: "Finalist - iCUBE State-level",
          desc: "Recognized for developing a High Blood Pressure Detection System prototype.",
          icon: "🎯",
        },
        {
          title: "Smart India Hackathon Finalist (2022)",
          desc: "Selected among top teams nationwide for multisensor utility clothing for miners.",
          icon: "🚀",
        },
        {
          title: "Paper Presentation - NCSPCN 2023",
          desc: "Presented research paper on Speech Controlled Wheelchair at NCSPCN-23.",
          icon: "📄",
        },
        {
          title: "NPTEL Certifications (Silver Elite)",
          desc: "Awarded for Digital Circuits, Java, and Joy of Computing in Python courses.",
          icon: "🎓",
        },
      ].map((ach, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-sm hover:shadow-xl transition p-6 text-center flex flex-col items-center justify-center"
        >
          <div className="text-4xl mb-4">{ach.icon}</div>
          <h4 className="font-semibold text-lg mb-2">{ach.title}</h4>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            {ach.desc}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* CONTACT */}
      <section id="contact" className="bg-neutral-100 dark:bg-neutral-800 py-12 text-center">
        <h3 className="text-2xl font-semibold mb-4">Get in touch</h3>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a className="flex items-center gap-2 hover:text-blue-600" href={`mailto:${data.contact.email}`}><Mail size={18} /> {data.contact.email}</a>
          <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-600"><Linkedin size={18} /> LinkedIn</a>
          <a href={data.contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-blue-600"><Github size={18} /> GitHub</a>
        </div>
      </section>

      <footer className="text-center py-6 text-sm text-neutral-500 dark:text-neutral-400">
        © {new Date().getFullYear()} {data.name} — Built with React & Tailwind.
      </footer>
    </div>
  );
}
