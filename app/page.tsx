"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [isShrunk, setIsShrunk] = useState(false);

  // ✅ Scroll animation
  useEffect(() => {
    gsap.fromTo(
      ".section",
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".section",
          start: "top 80%",
        },
      }
    );
  }, []);

  // ✅ Detect section & navbar shrink
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id") || "home";
        }
      });
      setActiveSection(current);
      setIsShrunk(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const projects = [
  {
    title: "Autoffer",
    image: "/autoffer.png",
    description: `Autoffer is a reactive, cloud-native platform that digitizes BOQ parsing, quoting, 
and real-time collaboration for the aluminum construction industry. 
It shortens quoting from hours/days to minutes/seconds via automated document parsing (DocAI), 
project lifecycle management, and an RSocket-based chat and workflow engine.`,
    technologies: [
      "Kotlin",
      "Spring Boot",
      "MongoDB",
      "Android",
      "RSocket",
      "DocAI",
    ],
    link: "https://github.com/Roei2606/Autoffer_Server",
  },
  {
    title: "DailyMood",
    image: "/dailymood.png",
    description: `DailyMood is a modern iOS application that allows users to track and reflect on 
their mood daily through an engaging and minimal user interface. 
Built using Swift, Firebase, and Lottie animations, the app supports journal entries, 
mood analysis, calendar browsing, and personalized insights.`,
    technologies: ["Swift", "Firebase", "Lottie", "UIKit"],
    link: "https://github.com/Roei2606/DailyMoodAppFinal",
  },
  {
    title: "Real Estate Agent App",
    image: "/realestate.png",
    description: `This application is designed for real estate agents to manage their profiles, 
properties, and meetings efficiently. Agents can create their profiles, add properties they have exclusivity on, 
and schedule and manage meetings with potential clients. The app uses Firebase Authentication and Firebase Realtime Database 
to store agent details, property information, and meeting schedules in real time.`,
    technologies: ["Kotlin", "Firebase", "Realtime DB", "Material Design"],
    link: "https://github.com/Roei2606/RealEstateApp",
  },
  {
    title: "KidApp & KinderKit",
    image: "/kidapp.png",
    description: `KinderKit and KidApp are two synchronized applications forming an integrated child management ecosystem. 
KinderKit enables parents to manage children’s data, schedules, and tasks, while KidApp allows kids to view their information, 
receive notifications, and complete assigned activities. Both apps share the same backend and database for seamless 
synchronization and real-time updates.`,
    technologies: ["Kotlin", "Firebase", "Realtime DB", "Android"],
    link: "https://github.com/Roei2606/KidApp",
  },
  {
    title: "Escape From Fire (Android Game)",
    image: "/escapefromfire.png",
    description: `Welcome to "Escape From Fire," an exhilarating game developed for Android devices 
using Android Studio, Java, and XML. In "Escape From Fire," players take on the role of a courageous firefighter 
attempting to evade falling fire while collecting life-saving water drops.`,
    technologies: ["Java", "Android Studio", "XML", "Game Loop"],
    link: "https://github.com/Roei2606/Escape-from-fire-Game",
  },
  {
    title: "Card Game (iOS)",
    image: "/cardgame.png",
    description: `A modern, animated, and sound-enhanced iOS Card Game built in Swift using UIKit. 
The game simulates the classic "War" card game: in each round, both the player and the PC draw a card — 
the higher card wins the round. First to win more rounds out of 10 is the winner. 
In case of a tie after 10 rounds, the game continues until there is a clear winner.`,
    technologies: ["Swift", "UIKit", "AVFoundation", "Animations"],
    link: "https://github.com/Roei2606/CardGameFinal",
  },
];


  return (
    <main className="bg-white text-black min-h-screen overflow-x-hidden scroll-smooth">
      {/* ✅ Navbar */}
      <header
        className={`fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur-md shadow-sm transition-all duration-300 ${
          isShrunk ? "py-2 shadow-md" : "py-4"
        }`}
      >
        <nav className="flex justify-between items-center px-8 md:px-20 transition-all duration-300">
         <a
  href="#home"
  className="flex items-center gap-2 transition-transform hover:scale-105"
>
  <img
    src="/logo.png"
    alt="Roei Hakmon Logo"
    className={`object-contain transition-all duration-300 
      ${isShrunk ? "h-8 md:h-10" : "h-12 md:h-14"}
    `}
  />
</a>



          <ul className="flex gap-6 text-gray-700 font-medium">
            {[
              { id: "home", label: "Home" },
              { id: "projects", label: "Projects" },
              { id: "skills", label: "Skills" },
              { id: "contact", label: "Contact" },
            ].map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`transition-colors ${
                    activeSection === link.id
                      ? "text-black font-semibold border-b-2 border-gray-800 pb-1"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ✅ Spacer to prevent cutting under navbar */}
      <div className="h-[90px] md:h-[100px]" />

      {/* ✅ Hero Section - תמונה למעלה במובייל */}
      <section
        id="home"
        className="min-h-screen flex flex-col-reverse md:flex-row justify-center items-center bg-white px-8 md:px-24 text-left gap-12 pt-20 md:pt-0"
      >
        {/* Left side – Text */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex flex-col justify-center items-start"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4 leading-tight">
            Hi, I’m <span className="text-gray-500">Roei David Hakmon</span>
          </h1>

          <p className="text-lg text-gray-700 max-w-xl leading-relaxed mb-8">
            B.Sc. Software Engineering graduate and{" "}
            <span className="font-semibold">Full-Stack Developer</span>,
            specializing in building modern, high-performance mobile and web
            applications with a focus on clean design and great user experience.
          </p>

          <div className="flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-all"
            >
              View My Work
            </a>
            <a
              href="/Roei_David_Hakmon_CV.pdf"
              download="Roei_David_Hakmon_CV.pdf"
              className="px-6 py-3 border border-gray-400 text-gray-700 rounded-lg hover:bg-gray-100 transition-all"
            >
              Download CV
            </a>
          </div>
        </motion.div>

        {/* Right side – Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center items-center mb-10 md:mb-0"
        >
          <img
            src="/profile.jpg"
            alt="Roei Hakmon"
            className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-xl object-cover hover:scale-105 transition-transform duration-500"
          />
        </motion.div>
      </section>

      {/* ✅ Projects Section - עם swipe ו־dots */}
<section
  id="projects"
  className="section min-h-screen flex flex-col justify-center items-center bg-gray-50 px-6 py-24 overflow-hidden"
>
  <h2 className="text-4xl font-semibold mb-12 text-center">My Projects</h2>

  <div className="flex flex-col justify-center items-center w-full max-w-6xl">
    <div className="relative w-full min-h-[650px] md:h-[550px] flex justify-center items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={(event, info) => {
            if (info.offset.x < -100) {
              // גרירה שמאלה – הבא
              setCurrentIndex((prev) =>
                prev === projects.length - 1 ? 0 : prev + 1
              );
            } else if (info.offset.x > 100) {
              // גרירה ימינה – הקודם
              setCurrentIndex((prev) =>
                prev === 0 ? projects.length - 1 : prev - 1
              );
            }
          }}
          className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row w-full h-auto md:h-full overflow-hidden justify-center items-center cursor-grab active:cursor-grabbing"
        >
          {/* תמונה למעלה במובייל */}
          <div className="flex-1 flex justify-center items-center bg-gray-100 p-6 h-auto md:h-full order-1 md:order-2">
            <img
              src={projects[currentIndex].image}
              alt={projects[currentIndex].title}
              className="max-h-[400px] md:max-h-[450px] w-full object-contain rounded-lg"
              style={{ maxWidth: "90%" }}
            />
          </div>

          {/* טקסט */}
          <div className="flex-1 flex flex-col justify-center items-start p-8 bg-white h-auto md:h-full order-2 md:order-1">
            <h3 className="text-3xl font-semibold mb-3 tracking-tight">
              {projects[currentIndex].title}
            </h3>
            <p className="text-gray-600 mb-6 whitespace-pre-line leading-relaxed">
              {projects[currentIndex].description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {projects[currentIndex].technologies.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
            <a
              href={projects[currentIndex].link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto text-center py-2 px-6 bg-black text-white rounded-lg hover:bg-gray-800 transition-all"
            >
              View Project
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>

    {/* ✅ נקודות ניווט */}
    <div className="flex gap-3 mt-10 justify-center">
      {projects.map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentIndex(index)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            currentIndex === index ? "bg-gray-700 scale-110" : "bg-gray-300"
          }`}
        />
      ))}
    </div>
    {/* ✅ GitHub link under dots */}
<p className="text-gray-600 text-base mt-6 text-center">
  For more projects, visit my{" "}
  <a
    href="https://github.com/Roei2606"
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-black underline hover:text-gray-700 transition-colors"
  >
    GitHub profile
  </a>
  .
</p>


    {/* ✅ רמז גרירה במובייל בלבד */}
    <p className="text-gray-400 text-sm mt-4 md:hidden select-none">
      ← Swipe to explore →
    </p>
  </div>
</section>


      {/* ✅ Skills Section */}
      <section
        id="skills"
        className="section min-h-screen flex flex-col justify-center items-center bg-white px-6 py-24"
      >
        <h2 className="text-4xl font-semibold mb-12 text-center">My Skills</h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.2 },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full"
        >
          {[
            {
              icon: "💎",
              title: "Expert",
              items: [
                "Java",
                "Kotlin (Android + Backend)",
                "Swift (UIKit, Firebase, Lottie)",
                "Spring Boot (Reactive, RSocket)",
                "MongoDB",
                "Firebase (Auth, Firestore, Realtime DB, Storage)",
                "Material Design / Material Components",
                "Reactive Programming (Flux / Mono)",
                "Android Studio / IntelliJ IDEA",
                "Git & GitHub",
              ],
            },
            {
              icon: "⚙️",
              title: "Advanced",
              items: [
                "Next.js / React.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "FastAPI (Python)",
                "Google Cloud Platform (GCP)",
                "Docker & Cloud Run Deployment",
                "CI/CD (GitHub Actions)",
                "RSocket Communication",
                "Postman (API testing)",
                "MVVM / MVC Architectures",
                "Figma (UI/UX prototyping)",
              ],
            },
            {
              icon: "🧩",
              title: "Familiar",
              items: [
                "Python (AI scripts, automation)",
                "JavaScript (Frontend scripting)",
                "C# (academic projects)",
                "SQL (basic queries)",
                "Nginx / Reverse Proxy",
                "Shell scripting (start/stop automation)",
                "Firebase Cloud Messaging (Push Notifications)",
              ],
            },
          ].map((group, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6 }}
              className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{group.icon}</span>
                <h3 className="text-2xl font-semibold">{group.title}</h3>
              </div>
              <ul className="text-gray-700 leading-relaxed list-disc list-inside space-y-1">
                {group.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-16 text-center max-w-4xl"
        >
          <h3 className="text-2xl font-semibold mb-4">💡 Soft Skills</h3>
          <p className="text-gray-600 leading-relaxed">
            Strong analytical and problem-solving skills • Product-oriented
            mindset • Clean architecture & modular design • Team collaboration •
            UI/UX sensitivity • Passion for innovation and automation
          </p>
        </motion.div>
      </section>

      {/* ✅ Contact Section with Flaticon images */}
<section
  id="contact"
  className="section min-h-screen flex flex-col justify-center items-center bg-gray-100 px-6 py-24"
>
  <h2 className="text-4xl font-semibold mb-6 text-center">Contact</h2>
  <p className="text-gray-600 mb-10 text-center">
    Let’s collaborate! You can reach out to me through:
  </p>

  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={{
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { staggerChildren: 0.2 },
      },
    }}
    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
  >
    {/* Email */}
    <motion.a
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
      href="mailto:roei2606@gmail.com"
      className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md hover:bg-gray-50 transition-all text-gray-800"
    >
      <img
        src="/email.png"
        alt="Email"
        className="w-7 h-7 object-contain"
      />
      <span>Email</span>
    </motion.a>

    {/* LinkedIn */}
    <motion.a
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
      href="https://www.linkedin.com/in/roei-hakmon-202306217/"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md hover:bg-gray-50 transition-all text-gray-800"
    >
      <img
        src="/linkedin.png"
        alt="LinkedIn"
        className="w-7 h-7 object-contain"
      />
      <span>LinkedIn</span>
    </motion.a>

    {/* Phone (only on mobile) */}
    <motion.a
      variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
      href="tel:0502282600"
      className="flex items-center gap-3 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md hover:bg-gray-50 transition-all text-gray-800 sm:hidden"
    >
      <img
        src="/phone.png"
        alt="Phone"
        className="w-7 h-7 object-contain"
      />
      <span>Call Me</span>
    </motion.a>
  </motion.div>
</section>

    </main>
  );
}
