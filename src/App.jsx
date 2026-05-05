import { useEffect, useState } from "react";
import heroImg from "./assets/profile.png";
import { motion, AnimatePresence } from "framer-motion";
import work1 from "./assets/work1.png";
import work2 from "./assets/work2.png";
import work3 from "./assets/work3.png";

function App() {

  const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });
};

  const workImages = [work1, work2, work3];
  const [currentSlide, setCurrentSlide] = useState(0);

  const journey = [
  {
    title: "Started Creative Journey",
    desc: "Exploring design, content, and digital space.",
  },
  {
    title: "Built 5K+ Artist Community",
    desc: "Focused on collaboration, engagement, and growth.",
  },
  {
    title: "Working with Creators & Brands",
    desc: "Expanding network and building real-world impact.",
  },
];

  const services = [
  {
    title: "Entrepreneur",
    desc: "Building and scaling creative communities, including a 5K+ artist network with strong engagement and reach.",
  },
  {
    title: "Brand Designer",
    desc: "Designing logos, brand identities, and posters that help brands stand out and connect with their audience.",
  },
  {
    title: "Show Management",
    desc: "Planning and managing events, handling coordination, promotions, and execution for impactful experiences.",
  },
  {
    title: "Content Maker",
    desc: "Creating engaging content with 10K+ average reel views, focused on growth, storytelling, and audience connection.",
  },
];
  const [active, setActive] = useState("Home");
  const links = ["Home", "About", "Work", "Services", "Contact"];
  const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};
const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const visited = localStorage.getItem("visited");

    if (!visited) {
      setShowIntro(true);
      localStorage.setItem("visited", "true");

      setTimeout(() => {
        setShowIntro(false);
      }, 2500); // 🔥 2.5 sec (not 10 sec)
    }
  }, []);

  return (
    <div className="bg-[#0b0b0b] text-white">
      


      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black flex items-center justify-center z-[999]"
          >
            <motion.h1
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl font-bold text-white"
            >
              <span className="text-red-500">Welcome</span> 
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>




      <nav className="w-full absolute top-0 left-0 z-50 px-6 md:px-16 py-6 flex items-center justify-between">
          <h1 className="text-red-500 text-2xl font-semibold tracking-wider">
            DP
          </h1>

          <ul className="hidden md:flex gap-10 text-sm tracking-wide">
            {links.map((link) => (
              <li
                key={link}
                onClick={() => {
  setActive(link);

  const section = document.getElementById(link.toLowerCase());
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}}
                className={`cursor-pointer relative transition ${
                  active === link
                    ? "text-red-500"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link}
                {active === link && (
                  <span className="absolute left-0 -bottom-2 w-full h-[2px] bg-red-500"></span>
                )}
              </li>
            ))}
          </ul>

          
        </nav>

      {/* HERO SECTION */}
      <section id="home" className="min-h-screen bg-[#0a0a0a] flex flex-col md:flex-row items-center justify-between px-6 md:px-16 overflow-hidden">

        {/* NAVBAR */}
        

        {/* LEFT CONTENT */}
        <motion.div
  variants={container}
  initial="hidden"
  animate="show"
  className="max-w-xl mt-20 md:mt-0 space-y-3"
>
  <motion.p
    variants={item}
    className="tracking-[3px] text-sm opacity-70"
  >
    ENTREPRENEUR
  </motion.p>

  <motion.h1
    variants={item}
    className="text-5xl md:text-7xl font-extrabold"
  >
    <span className="text-gray-300">DEV</span>{" "}
    <span className="text-red-500">PATEL</span>
  </motion.h1>

  <motion.p
    variants={item}
    className="text-sm opacity-60"
  >
    BRAND DESIGNER | SHOW MANAGEMENT | CONTENT MAKER
  </motion.p>

  <motion.h2
    variants={item}
    className="text-xl md:text-3xl mt-4 leading-relaxed"
  >
    I don’t just build brands. <br />
    I create{" "}
    <span className="text-red-500 italic">experiences</span> <br />
    that people remember.
  </motion.h2>

  <motion.div
    variants={item}
    className="flex gap-4 mt-6"
  >
    <button
  onClick={() => {
    const section = document.getElementById("showcase");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="bg-red-500 hover:bg-red-600 px-6 py-3 font-semibold tracking-wide transition"
>
  VIEW MY WORK →
</button>

    <button
  onClick={() => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
  className="border border-gray-600 hover:border-red-500 hover:text-red-500 px-6 py-3 font-semibold tracking-wide transition"
>
  LET'S COLLABORATE →
</button>
  </motion.div>
</motion.div>

        {/* RIGHT IMAGE */}
        {/* DESKTOP IMAGE */}
<div className="relative hidden lg:flex items-end justify-center w-[500px] h-[650px]">
  <div className="absolute w-[550px] h-[550px] bg-red-600/30 blur-[140px] rounded-full"></div>

  <img
    src={heroImg}
    alt="Dev Patel"
    className="relative z-10 object-contain [transform:scale(2.8)]"
  />
</div>

{/* MOBILE IMAGE */}
<div className="flex lg:hidden justify-center mt-10">
  <div className="relative w-[260px] h-[320px] overflow-hidden rounded-xl">
    
    <div className="absolute inset-0 bg-red-600/20 blur-[60px] rounded-full"></div>

    <img
      src={heroImg}
      alt="Dev Patel"
      className="relative z-10 w-full h-full object-cover"
    />
  </div>
</div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-6 text-center">
  <motion.p
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 0.5 }}
  className="text-red-500 tracking-widest text-sm"
>
  SERVICES
</motion.p>

<motion.h2
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 0.6, delay: 0.15 }}
  className="text-4xl font-bold mt-2"
>
  What I Do
</motion.h2>

  <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 mt-12">
  {services.map((item, i) => (
    <motion.div
      key={i}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}

      animate={{
        y: [0, -8, 0],
      }}

      transition={{
        delay: i * 0.15,
        duration: 0.5,
        y: {
          repeat: Infinity,
          duration: 4 + i,
          ease: "easeInOut",
        },
      }}

      whileHover={{
        scale: 1.05,
        boxShadow: "0px 0px 25px rgba(255,0,0,0.2)",
      }}

      className="bg-[#111] p-6 rounded-xl border border-[#222] hover:border-red-500 text-left"
    >
      <h3 className="text-lg font-semibold">{item.title}</h3>

      <p className="text-gray-400 text-sm mt-2 leading-relaxed">
        {item.desc}
      </p>
    </motion.div>
  ))}
</div>
</section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-12 bg-black overflow-hidden">

  {/* LEFT CONTENT */}
  <motion.div
    className="flex-1 max-w-xl"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.3 }}
    variants={{
      hidden: {},
      show: {
        transition: { staggerChildren: 0.15 },
      },
    }}
  >

    {/* ABOUT ME (glow) */}
    <motion.p
      variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
      className="text-sm tracking-widest mb-3"
    >
      <motion.span
        className="text-red-500"
        animate={{
          textShadow: [
            "0 0 6px rgba(255,0,0,0.5)",
            "0 0 18px rgba(255,0,0,0.9)",
            "0 0 6px rgba(255,0,0,0.5)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ABOUT ME
      </motion.span>
    </motion.p>

    {/* HEADING */}
    <motion.h2
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
      className="text-4xl md:text-5xl font-bold leading-tight"
    >
      More Than Just{" "}
      <motion.span
        className="text-red-500"
        animate={{
          textShadow: [
            "0 0 6px rgba(255,0,0,0.5)",
            "0 0 18px rgba(255,0,0,0.9)",
            "0 0 6px rgba(255,0,0,0.5)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Design.
      </motion.span>
    </motion.h2>

    {/* PARAGRAPH */}
    <motion.p
      variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
      className="text-gray-400 mt-6 leading-relaxed"
    >
      I'm <span className="text-white font-semibold">Dev Patel</span>, a 21-year-old 
      B.Tech CSE student based in Ahmedabad.
      <br /><br />
      Over the past{" "}
      <motion.span
        className="text-red-500 font-semibold"
        animate={{
          textShadow: [
            "0 0 6px rgba(255,0,0,0.5)",
            "0 0 14px rgba(255,0,0,0.8)",
            "0 0 6px rgba(255,0,0,0.5)",
          ],
        }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        5+ years
      </motion.span>, 
      I’ve focused on building strong networks, sharpening creative skills, 
      and working with people across design, content, and events.
      <br /><br />
      I’m not just learning — I’m consistently improving, creating, and 
      turning ideas into real impact.
    </motion.p>

    {/* QUOTES */}
    <motion.div
      variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
      className="mt-6 space-y-2 text-sm text-gray-500 italic"
    >
      <p>“Consistency builds everything.”</p>
      <p>“Your network is your real power.”</p>
      <p>“Ideas are nothing without execution.”</p>
    </motion.div>

  </motion.div>

  {/* RIGHT IMAGE (UNCHANGED) */}
  <div className="flex-1 relative flex justify-center items-end h-[500px]">

    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="absolute w-[500px] h-[500px] bg-red-600/25 blur-[140px] rounded-full"
    />

    <motion.img
      src={heroImg}
      alt="Dev"
      initial={{ opacity: 0, y: 80, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative z-10 h-full object-contain"
    />

    <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent"></div>

  </div>

</section>

      {/* PROJECTS */}
<section id="work" className="py-20 px-6 text-center">

  {/* HEADER */}
  <motion.p
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.5 }}
    className="text-red-500 text-sm tracking-widest"
  >
    FEATURED WORK
  </motion.p>

  <motion.h2
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.6, delay: 0.1 }}
    className="text-4xl font-bold mt-2"
  >
    Selected Projects
  </motion.h2>

  {/* CARDS */}
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.2,
        },
      },
    }}
    className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 mt-12"
  >

    {/* CARD 1 */}
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 60, scale: 0.95 },
        show: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="bg-[#111] p-6 rounded-xl border border-[#222] hover:border-red-500 transition text-left"
    >
      <h3 className="text-lg font-semibold">
        Talented Artist Community
      </h3>

      <p className="text-gray-400 text-sm mt-2">
        Built and scaled a creative community with{" "}
        <span className="text-red-500 font-semibold">5,000+ members</span>.
      </p>

      <p className="text-gray-500 text-sm mt-2">
        Achieving{" "}
        <span className="text-red-500">10K+ average Instagram reel views</span>{" "}
        through content strategy and audience engagement.
      </p>
    </motion.div>

    {/* CARD 2 */}
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 60, scale: 0.95 },
        show: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="bg-[#111] p-6 rounded-xl border border-[#222] hover:border-red-500 transition text-left"
    >
      <h3 className="text-lg font-semibold">
        Brand Identity & Posters
      </h3>

      <p className="text-gray-400 text-sm mt-2">
        Designed logos, brand identities, and promotional posters for multiple brands and events.
      </p>

      <p className="text-gray-500 text-sm mt-2">
        Focused on visual storytelling that drives recognition and engagement.
      </p>
    </motion.div>

    {/* CARD 3 */}
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 60, scale: 0.95 },
        show: { opacity: 1, y: 0, scale: 1 },
      }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="bg-[#111] p-6 rounded-xl border border-[#222] hover:border-red-500 transition text-left"
    >
      <h3 className="text-lg font-semibold">
        Influencer & Artist Network
      </h3>

      <p className="text-gray-400 text-sm mt-2">
        Built strong connections with{" "}
        <span className="text-red-500 font-semibold">
          100+ influencers & singers
        </span>.
      </p>

      <p className="text-gray-500 text-sm mt-2">
        Leveraging collaborations for events, promotions, and content growth.
      </p>
    </motion.div>

  </motion.div>

</section>


<section id="showcase" className="py-32 px-6 bg-black text-center">
  

  <h2 className="text-4xl font-bold mb-12">
    Work Showcase
  </h2>

  <div className="relative max-w-4xl mx-auto">

    {/* IMAGE */}
    <div className="relative rounded-2xl overflow-hidden border border-[#222] shadow-[0_0_40px_rgba(255,0,0,0.15)]">
  <img
    src={workImages[currentSlide]}
    alt="work"
    className="w-full h-[500px] md:h-[600px] object-contain bg-black transition duration-500"
  />
</div>
    {/* LEFT BUTTON */}
    <button
  onClick={() =>
    setCurrentSlide((prev) =>
      prev === 0 ? workImages.length - 1 : prev - 1
    )
  }
  className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-red-500 px-5 py-3 text-xl transition"
>
  ‹
</button>

<button
  onClick={() =>
    setCurrentSlide((prev) =>
      prev === workImages.length - 1 ? 0 : prev + 1
    )
  }
  className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-red-500 px-5 py-3 text-xl transition"
>
  ›
</button>
  </div>

  {/* DOTS */}
  <div className="flex justify-center gap-3 mt-6">
    {workImages.map((_, i) => (
      <div
        key={i}
        onClick={() => setCurrentSlide(i)}
        className={`w-3 h-3 rounded-full cursor-pointer ${
          i === currentSlide ? "bg-red-500" : "bg-gray-500"
        }`}
      />
    ))}
  </div>

</section>












      {/* CTA */}

      <section className="relative py-32 px-6 text-white overflow-hidden">

  {/* 🔴 BASE GRADIENT */}
  <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0b0b0b] to-black"></div>

  {/* 🔥 RED GLOW */}
  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/10 blur-[160px] rounded-full"></div>

  {/* NOISE */}
  <div className="absolute inset-0 opacity-[0.03] bg-[url('/noise.png')]"></div>

  {/* CONTENT */}
  <div className="relative z-10">

    {/* HEADER */}
    <div className="text-center mb-16">
      <p className="text-red-500 text-sm tracking-widest">MY JOURNEY</p>
      <h2 className="text-4xl font-bold mt-2">Experience & Growth</h2>
    </div>

    <div className="relative max-w-4xl mx-auto">

      {/* 🔴 CENTER LINE (improved) */}
      <div className="absolute left-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-transparent via-red-500 to-transparent -translate-x-1/2"></div>

      {/* ITEMS */}
      {journey.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.2 }}
          className="relative flex items-center justify-between mb-12"
        >

          {/* LEFT */}
          {i % 2 === 0 ? (
            <div className="w-1/2 pr-8 text-right">
              <div className="bg-[#111]/80 backdrop-blur-md p-5 rounded-xl border border-[#222] hover:border-red-500 transition hover:shadow-[0_0_20px_rgba(255,0,0,0.15)]">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
              </div>
            </div>
          ) : (
            <div className="w-1/2" />
          )}

          {/* 🔴 CENTER DOT */}
          <div className="relative z-10 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-4 h-4 bg-red-500 rounded-full shadow-[0_0_15px_rgba(255,0,0,0.8)]"
            ></motion.div>
          </div>

          {/* RIGHT */}
          {i % 2 !== 0 ? (
            <div className="w-1/2 pl-8 text-left">
              <div className="bg-[#111]/80 backdrop-blur-md p-5 rounded-xl border border-[#222] hover:border-red-500 transition hover:shadow-[0_0_20px_rgba(255,0,0,0.15)]">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
              </div>
            </div>
          ) : (
            <div className="w-1/2" />
          )}

        </motion.div>
      ))}

    </div>

  </div>

</section>
      

      {/* CONTACT */}
<section id="contact" className="py-24 px-6 md:px-16 bg-[#0b0b0b]">

  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

    {/* LEFT INFO */}
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={{
        hidden: {},
        show: {
          transition: { staggerChildren: 0.15 },
        },
      }}
    >

      <motion.p
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
        className="text-red-500 tracking-widest text-sm mb-3"
      >
        CONTACT
      </motion.p>

      <motion.h2
        variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }}
        className="text-4xl md:text-5xl font-bold"
      >
        Let’s Work{" "}
        <motion.span
          className="text-red-500"
          animate={{
            textShadow: [
              "0 0 6px rgba(255,0,0,0.5)",
              "0 0 18px rgba(255,0,0,0.9)",
              "0 0 6px rgba(255,0,0,0.5)",
            ],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Together
        </motion.span>
      </motion.h2>

      <motion.p
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
        className="text-gray-400 mt-4"
      >
        Have a project in mind or just want to connect? Reach out and let’s create something impactful.
      </motion.p>

      <motion.div
        variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
        className="mt-8 space-y-4 text-gray-300"
      >

        <p>
          <span className="text-red-500 font-semibold">Email:</span>{" "}
          bondchilling@gmail.com
        </p>

        <p>
          <span className="text-red-500 font-semibold">Phone:</span>{" "}
          8200535986
        </p>

        <p>
          <span className="text-red-500 font-semibold">Location:</span>{" "}
          Ahmedabad, India
        </p>

      </motion.div>
    </motion.div>

    {/* RIGHT FORM */}
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      className="bg-[#111] p-6 rounded-xl border border-[#222]"
    >

      <form className="space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 bg-black border border-[#222] rounded-md focus:outline-none focus:border-red-500 transition"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 bg-black border border-[#222] rounded-md focus:outline-none focus:border-red-500 transition"
        />

        <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full p-3 bg-black border border-[#222] rounded-md focus:outline-none focus:border-red-500 transition"
        ></textarea>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 py-3 font-semibold transition"
        >
          SEND MESSAGE →
        </motion.button>

      </form>

    </motion.div>

  </div>

</section>
<footer className="bg-black border-t border-[#111] py-10 px-6 md:px-16">

  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

    {/* LEFT */}
    <div className="text-center md:text-left">
      <h1 className="text-red-500 text-2xl font-semibold tracking-wider">
        DP
      </h1>

      <p className="text-gray-500 text-sm mt-2">
        © {new Date().getFullYear()} Dev Patel. All rights reserved.
      </p>
    </div>

    {/* CENTER LINKS */}
    <ul className="flex gap-6 text-sm text-gray-400">
  {["Home", "About", "Work", "Services", "Contact"].map((item, i) => (
    <li
      key={i}
      onClick={() => scrollToSection(item.toLowerCase())}
      className="hover:text-red-500 cursor-pointer transition"
    >
      {item}
    </li>
  ))}
</ul>

    {/* RIGHT SOCIAL */}
    

  </div>

</footer>

    </div>
  );
}

export default App;