<script setup>
import { ref, onMounted } from "vue";
import { Storage } from "aws-amplify";

const avatarUrl = ref("");

onMounted(async () => {
  try {
    avatarUrl.value = await Storage.get("pixel_self_240_240.png", {
      level: "public",
    });
  } catch (e) {
    console.error("Could not load avatar", e);
  }

  // Intersection observer for scroll animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          // Animate skill bars
          entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
            bar.style.width = bar.dataset.width + "%";
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  document
    .querySelectorAll(".fade-in, .timeline-item, .project-card, .hobby-card")
    .forEach((el) => observer.observe(el));

  // Stagger delays
  document.querySelectorAll(".project-card").forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });
  document.querySelectorAll(".hobby-card").forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.07}s`;
  });
  document.querySelectorAll(".timeline-item").forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.15}s`;
  });
});
</script>

<template>
  <!-- HERO -->
  <section id="hero">
    <div class="hero-text">
      <div class="hero-eyebrow">Full Stack Developer</div>
      <h1 class="hero-name">Jerry <em>Li</em></h1>
      <p class="hero-title">
        I build robust, scalable systems and elegant user experiences — bridging
        complex backend infrastructure with beautiful, intuitive interfaces.
      </p>
      <div class="hero-cta">
        <a href="#projects" class="btn-primary">View My Work</a>
        <a href="#contact" class="btn-outline">Get In Touch</a>
      </div>
    </div>
    <div class="hero-visual">
      <div class="avatar-ring">
        <div class="orbit-dot"></div>
        <div class="orbit-dot"></div>
        <div class="orbit-dot"></div>
        <div class="orbit-dot"></div>
        <div class="avatar-inner">
          <img
            v-if="avatarUrl"
            :src="avatarUrl"
            alt="Jerry Li"
            class="avatar-photo"
          />
          <span v-else class="avatar-emoji">👨‍💻</span>
        </div>
      </div>
    </div>
  </section>

  <!-- EXPERIENCE -->
  <section id="experience">
    <div class="exp-container">
      <div class="exp-header fade-in">
        <div class="section-label">Career</div>
        <h2 class="section-title">Professional Experience</h2>
        <p class="section-desc">
          Over 15 years building software across fintech, media, and enterprise
          — from Frontend roots to full stack leadership.
        </p>
      </div>

      <div class="timeline">
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="exp-card">
            <div class="exp-meta">
              <span class="exp-role">Lead Developer</span>
              <span class="exp-period">2022 – Present</span>
            </div>
            <div class="exp-company">⚡ SS&C Technology · New York, NY</div>
            <p class="exp-desc">
              Led the end-to-end development of a high-revenue financial
              reporting platform, leveraging AI models and a modern React/.NET 7
              stack to enable users to build complex, custom reports with
              interactive widgets. Architected a scalable, high-performance UI
              using TypeScript, AG-Grid, and RTK Query while establishing
              rigorous quality standards through Vitest and comprehensive code
              reviews. Spearheaded the adoption of new technologies and mentored
              junior engineers to streamline the development lifecycle and
              ensure architectural consistency across the product.
            </p>
            <div class="tag-list">
              <span class="tag">Vue.js</span>
              <span class="tag">JavaScript</span>
              <span class="tag">Webpack</span>
              <span class="tag">Vuex</span>
              <span class="tag">SASS</span>
            </div>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="exp-card">
            <div class="exp-meta">
              <span class="exp-role">Senior Frontend Developer</span>
              <span class="exp-period">2015 – 2022</span>
            </div>
            <div class="exp-company">⚡ WhipMedia · New York, NY</div>
            <p class="exp-desc">
              Led frontend architecture for Content Value Management Platform
              and WhipMedia Exchange. Built webpack-based dev environments
              supporting Babel, Marionette, Vue, and SASS. Refactored a
              3000-line core library, reducing code by 15% while improving
              performance. Automated tagging workflows, cutting a 20-minute
              manual process down to 5 minutes.
            </p>
            <div class="tag-list">
              <span class="tag">Vue.js</span>
              <span class="tag">JavaScript</span>
              <span class="tag">Webpack</span>
              <span class="tag">Vuex</span>
              <span class="tag">SASS</span>
            </div>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="exp-card">
            <div class="exp-meta">
              <span class="exp-role">M.S. Computer Science</span>
              <span class="exp-period">2012 – 2014</span>
            </div>
            <div class="exp-company">
              🎓 New Jersey Institute of Technology · Newark, NJ
            </div>
            <p class="exp-desc">
              Worked in the Computing Service Department as Linux programmer.
              Upgraded Tomcat 5.0 → 7.0, wrote shell scripts (tcsh &amp; bash),
              and refactored login shells. Thesis project: XSearch — a web-based
              XML search engine using SAX parsing and MySQL indexing.
            </p>
            <div class="tag-list">
              <span class="tag">Java</span>
              <span class="tag">JSP</span>
              <span class="tag">MySQL</span>
              <span class="tag">Linux</span>
            </div>
          </div>
        </div>

        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="exp-card">
            <div class="exp-meta">
              <span class="exp-role">Software Engineer</span>
              <span class="exp-period">2009 – 2012</span>
            </div>
            <div class="exp-company">
              🌐 Oracle Research &amp; Development Center · China
            </div>
            <p class="exp-desc">
              Developed multilingual patches for PeopleSoft serving global
              customers. Tested core modules including Integration Broker and
              PeopleTools against release plans.
            </p>
            <div class="tag-list">
              <span class="tag">PeopleSoft</span>
              <span class="tag">Oracle DB</span>
              <span class="tag">Java</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section id="projects">
    <div class="fade-in" style="max-width: 1100px; margin: 0 auto 3rem">
      <div class="section-label">Work</div>
      <h2 class="section-title">Featured Projects</h2>
      <p class="section-desc">
        Things I've built — from open source tools to experiments in learning.
      </p>
    </div>
    <div class="projects-grid">
      <div class="project-card">
        <div class="project-icon">📖</div>
        <div class="project-name">How Reactivity works in Vue 2</div>
        <p class="project-desc">
          A line-by-line breakdown of the Vue 2 source code, designed for
          developers seeking a deep dive into the inner workings of its
          reactivity system.
        </p>
        <div class="tag-list" style="margin-bottom: 1.2rem">
          <span class="tag">Vue.js</span>
          <span class="tag">JavaScript</span>
          <span class="tag">Open Source</span>
        </div>
        <a
          href="https://github.com/Guobacai/howtovue"
          target="_blank"
          class="project-link"
        >
          View on GitHub →
        </a>
      </div>

      <div class="project-card">
        <div class="project-icon">🔍</div>
        <div class="project-name">XSearch</div>
        <p class="project-desc">
          A web-based XML search engine built during graduate studies at NJIT.
          Users can search XML documents without knowing the exact schema
          structure. Uses SAX parsing, MySQL indexing, and custom ranking
          algorithms.
        </p>
        <div class="tag-list" style="margin-bottom: 1.2rem">
          <span class="tag">Java</span>
          <span class="tag">JSP</span>
          <span class="tag">MySQL</span>
          <span class="tag">SAX</span>
        </div>
        <span class="project-link project-link--muted">Academic Project</span>
      </div>

      <div class="project-card">
        <div class="project-icon">🌐</div>
        <div class="project-name">Simpleact UI</div>
        <p class="project-desc">
          A mini library of UI components based on Goldman Sachs Design.
        </p>
        <div class="tag-list" style="margin-bottom: 1.2rem">
          <span class="tag">Typescript</span>
          <span class="tag">React</span>
          <span class="tag">Tailwind CSS</span>
          <span class="tag">Storybook</span>
        </div>
        <a
          href="https://github.com/Guobacai/simpleact-ui"
          target="_blank"
          class="project-link"
        >
          View on GitHub →
        </a>
      </div>
    </div>
  </section>

  <!-- SKILLS -->
  <section id="skills">
    <div class="skills-layout">
      <div class="fade-in">
        <div class="section-label">Expertise</div>
        <h2 class="section-title">Skills &amp; Tools</h2>
        <p class="section-desc" style="margin-bottom: 2rem">
          Languages, frameworks, and tools I reach for every day.
        </p>
        <div class="tools-cloud">
          <div class="tool-pill">
            <span class="dot"></span>Javascript/TypeScript
          </div>
          <div class="tool-pill"><span class="dot"></span>Claude Code</div>
          <div class="tool-pill"><span class="dot"></span>React</div>
          <div class="tool-pill"><span class="dot"></span>.NET</div>
          <div class="tool-pill"><span class="dot"></span>SQL Server</div>
          <div class="tool-pill"><span class="dot"></span>Git</div>
        </div>
      </div>

      <div class="fade-in">
        <div class="skill-category">
          <div class="skill-cat-title">Frontend</div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">
              JavaScript / TypeScript <span>90%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="90"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">Vue / Vuex <span>85%</span></div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="85"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">
              React/Redux/RTK Query<span>85%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="85"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">CSS / Tailwind <span>88%</span></div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="88"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">Jest / Vitest <span>70%</span></div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="70"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">
              AgGrid / Handsontable <span>80%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="80"></div>
            </div>
          </div>
        </div>
        <div class="skill-category">
          <div class="skill-cat-title">Backend &amp; Infrastructure</div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">.NET <span>40%</span></div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="40"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">Golang<span>30%</span></div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="30"></div>
            </div>
          </div>
          <div class="skill-bar-row">
            <div class="skill-bar-label">
              SQL Server / Mongo DB <span>60%</span>
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" data-width="60"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact">
    <div class="fade-in">
      <div class="section-label" style="color: var(--blue-200)">
        Let's Connect
      </div>
      <h2 class="section-title" style="color: white; margin-bottom: 1rem">
        Get In Touch
      </h2>
      <p class="contact-sub">
        Open to new opportunities, collaborations, and interesting
        conversations.<br />
        The best way to reach me is via LinkedIn or Gmail.
      </p>
      <div class="contact-links">
        <a
          href="https://github.com/Guobacai"
          target="_blank"
          class="contact-link"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.652.242 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.625-5.475 5.92.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"
            />
          </svg>
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/momo-long"
          target="_blank"
          class="contact-link"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path
              d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a1.98 1.98 0 0 1-1.978-1.98 1.98 1.98 0 1 1 1.978 1.98zm1.989 13.019H3.348V9h3.978v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
            />
          </svg>
          LinkedIn
        </a>
        <a href="mailto:jigang.dev@gmail.com" class="contact-link">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          jigang.dev@gmail.com
        </a>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer>
    <span>© 2026 Momo Long</span>
    <span>Built with Vue 3 · Tailwind CSS · AWS Amplify</span>
  </footer>
</template>

<style scoped>
/* ── HERO ── */
#hero {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding: 8rem 4rem 4rem;
  background: linear-gradient(145deg, #ffffff 40%, var(--blue-50) 100%);
  position: relative;
  overflow: hidden;
}

#hero::before {
  content: "";
  position: absolute;
  top: -120px;
  right: -120px;
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, var(--blue-100) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

#hero::after {
  content: "";
  position: absolute;
  bottom: -80px;
  left: 30%;
  width: 320px;
  height: 320px;
  background: radial-gradient(circle, var(--blue-50) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.hero-text {
  position: relative;
  z-index: 1;
}

.hero-eyebrow {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  color: var(--blue-500);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 1.2rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.hero-eyebrow::before {
  content: "";
  display: inline-block;
  width: 28px;
  height: 1.5px;
  background: var(--blue-400);
}

.hero-name {
  font-family: "DM Serif Display", serif;
  font-size: clamp(3rem, 5vw, 5.2rem);
  line-height: 1.05;
  color: var(--blue-900);
  margin-bottom: 0.6rem;
  letter-spacing: -0.03em;
}

.hero-name em {
  font-style: italic;
  color: var(--blue-500);
}

.hero-title {
  font-size: 1.1rem;
  font-weight: 300;
  color: var(--text-mid);
  margin-bottom: 2rem;
  line-height: 1.7;
  max-width: 440px;
}

.hero-cta {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-primary {
  background: var(--blue-500);
  color: white;
  text-decoration: none;
  padding: 0.8rem 1.8rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition:
    background 0.25s,
    transform 0.2s,
    box-shadow 0.25s;
  box-shadow: 0 4px 16px rgba(43, 134, 197, 0.3);
}

.btn-primary:hover {
  background: var(--blue-700);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(43, 134, 197, 0.35);
}

.btn-outline {
  border: 1.5px solid var(--blue-200);
  color: var(--blue-500);
  text-decoration: none;
  padding: 0.8rem 1.8rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  transition:
    border-color 0.25s,
    background 0.25s,
    transform 0.2s;
}

.btn-outline:hover {
  border-color: var(--blue-500);
  background: var(--blue-50);
  transform: translateY(-2px);
}

/* hero visual */
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
}

.avatar-ring {
  width: 320px;
  height: 320px;
  border-radius: 50%;
  border: 2px solid var(--blue-200);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  animation: spin-slow 20s linear infinite;
}

.avatar-ring::before {
  content: "";
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  border: 1px dashed var(--blue-100);
}

@keyframes spin-slow {
  to {
    transform: rotate(360deg);
  }
}

.orbit-dot {
  position: absolute;
  width: 10px;
  height: 10px;
  background: var(--blue-400);
  border-radius: 50%;
  box-shadow: 0 0 0 4px var(--blue-50);
}

.orbit-dot:nth-child(1) {
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
}

.orbit-dot:nth-child(2) {
  bottom: 0;
  left: 50%;
  transform: translate(-50%, 50%);
}

.orbit-dot:nth-child(3) {
  left: 0;
  top: 50%;
  transform: translate(-50%, -50%);
}

.orbit-dot:nth-child(4) {
  right: 0;
  top: 50%;
  transform: translate(50%, -50%);
}

.avatar-inner {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--blue-100), var(--blue-200));
  display: flex;
  align-items: center;
  justify-content: center;
  animation: spin-slow 20s linear infinite reverse;
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.avatar-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.avatar-emoji {
  font-size: 5.5rem;
}

/* ── SECTION SHARED ── */
section {
  padding: 6rem 4rem;
}

.section-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--blue-400);
  margin-bottom: 0.8rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-label::before {
  content: "";
  display: inline-block;
  width: 20px;
  height: 1.5px;
  background: var(--blue-400);
}

.section-title {
  font-family: "DM Serif Display", serif;
  font-size: clamp(2rem, 3.5vw, 3rem);
  color: var(--blue-900);
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.section-desc {
  font-size: 1rem;
  color: var(--text-mid);
  line-height: 1.8;
  max-width: 560px;
  margin-bottom: 3rem;
  font-weight: 300;
}

/* ── EXPERIENCE ── */
#experience {
  background: var(--off-white);
  position: relative;
}

#experience::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--blue-200), transparent);
}

.exp-container {
  max-width: 900px;
  margin: 0 auto;
}

.exp-header {
  margin-bottom: 3.5rem;
}

.timeline {
  position: relative;
}

.timeline::before {
  content: "";
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 1.5px;
  background: linear-gradient(to bottom, var(--blue-300), var(--blue-100));
}

.timeline-item {
  padding-left: 2.8rem;
  position: relative;
  margin-bottom: 3rem;
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.6s,
    transform 0.6s;
}

.timeline-item.visible {
  opacity: 1;
  transform: none;
}

.timeline-dot {
  position: absolute;
  left: -6px;
  top: 6px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--blue-500);
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 3px var(--blue-100);
}

.exp-card {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1.8rem 2rem;
  transition:
    box-shadow 0.3s,
    transform 0.3s;
}

.exp-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateX(4px);
}

.exp-meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

.exp-role {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--blue-900);
}

.exp-period {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.75rem;
  color: var(--blue-400);
  background: var(--blue-50);
  padding: 0.3rem 0.7rem;
  border-radius: 20px;
  border: 1px solid var(--blue-100);
}

.exp-company {
  font-size: 0.9rem;
  color: var(--blue-500);
  font-weight: 500;
  margin-bottom: 0.8rem;
}

.exp-desc {
  font-size: 0.9rem;
  color: var(--text-mid);
  line-height: 1.75;
  margin-bottom: 1rem;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  color: var(--blue-700);
  background: var(--blue-50);
  border: 1px solid var(--blue-100);
  padding: 0.25rem 0.65rem;
  border-radius: 20px;
  letter-spacing: 0.02em;
}

/* ── PROJECTS ── */
#projects {
  background: #ffffff;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  max-width: 1100px;
  margin: 0 auto;
}

.project-card {
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 2rem;
  background: #ffffff;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.6s,
    transform 0.6s,
    box-shadow 0.3s,
    border-color 0.3s;
}

.project-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.project-card:hover {
  box-shadow: var(--shadow-lg);
  border-color: var(--blue-200);
  transform: translateY(-4px);
}

.project-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--blue-400), var(--blue-200));
  opacity: 0;
  transition: opacity 0.3s;
}

.project-card:hover::before {
  opacity: 1;
}

.project-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--blue-50), var(--blue-100));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 1.2rem;
  border: 1px solid var(--blue-100);
}

.project-name {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--blue-900);
  margin-bottom: 0.5rem;
}

.project-desc {
  font-size: 0.88rem;
  color: var(--text-mid);
  line-height: 1.7;
  margin-bottom: 1.2rem;
}

.project-link {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--blue-500);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: gap 0.2s;
}

.project-link:hover {
  gap: 0.7rem;
}

.project-link--muted {
  color: var(--text-light);
  font-style: italic;
}

/* ── SKILLS ── */
#skills {
  background: linear-gradient(160deg, var(--blue-50), #ffffff 60%);
}

.skills-layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 5rem;
  max-width: 1000px;
  margin: 0 auto;
  align-items: start;
}

.skill-category {
  margin-bottom: 2rem;
}

.skill-cat-title {
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-light);
  margin-bottom: 1rem;
}

.skill-bar-row {
  margin-bottom: 1rem;
}

.skill-bar-label {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  color: var(--text-mid);
  margin-bottom: 0.4rem;
  font-weight: 500;
}

.skill-bar-label span {
  color: var(--blue-400);
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
}

.skill-bar-track {
  height: 6px;
  background: var(--blue-100);
  border-radius: 10px;
  overflow: hidden;
}

.skill-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--blue-400), var(--blue-500));
  border-radius: 10px;
  width: 0;
  transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.tools-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.tool-pill {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 50px;
  padding: 0.4rem 1rem;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-mid);
  transition:
    border-color 0.25s,
    color 0.25s,
    box-shadow 0.25s;
}

.tool-pill:hover {
  border-color: var(--blue-300);
  color: var(--blue-700);
  box-shadow: 0 2px 12px rgba(42, 108, 165, 0.12);
}

.tool-pill .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue-400);
  flex-shrink: 0;
}

/* ── CONTACT ── */
#contact {
  background: var(--blue-900);
  color: white;
  text-align: center;
}

.contact-sub {
  color: var(--blue-200);
  font-size: 1rem;
  margin-bottom: 2.5rem;
  line-height: 1.8;
}

.contact-links {
  display: flex;
  justify-content: center;
  gap: 1.2rem;
  flex-wrap: wrap;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: white;
  text-decoration: none;
  padding: 0.85rem 1.8rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  transition:
    background 0.25s,
    transform 0.2s,
    border-color 0.25s;
  backdrop-filter: blur(8px);
}

.contact-link:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

/* ── FOOTER ── */
footer {
  background: var(--blue-900);
  padding: 1.5rem 4rem;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--blue-200);
}

/* ── SCROLL ANIMATIONS ── */
.fade-in {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.7s ease,
    transform 0.7s ease;
}

.fade-in.visible {
  opacity: 1;
  transform: none;
}

/* ── RESPONSIVE ── */
@media (max-width: 900px) {
  #hero {
    grid-template-columns: 1fr;
    padding: 7rem 1.5rem 3rem;
    text-align: center;
  }

  .hero-eyebrow {
    justify-content: center;
  }

  .hero-cta {
    justify-content: center;
  }

  .hero-visual {
    margin-top: 3rem;
  }

  section {
    padding: 4rem 1.5rem;
  }

  .skills-layout {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  footer {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
    padding: 1.5rem;
  }
}
</style>
