<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const scrolled = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 20;
}

onMounted(() => {
  window.addEventListener("scroll", onScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
});
</script>

<template>
  <nav :class="['site-nav', { 'site-nav--scrolled': scrolled }]">
    <router-link class="nav-logo" to="/">Jerry Li</router-link>
    <ul class="nav-links">
      <li class="nav-item--dropdown">
        <router-link to="/">Home</router-link>
        <ul class="nav-dropdown">
          <li><router-link to="/#experience">Experience</router-link></li>
          <li><router-link to="/#projects">Projects</router-link></li>
          <li><router-link to="/#skills">Skills</router-link></li>
          <li><router-link to="/#contact">Contact</router-link></li>
        </ul>
      </li>
      <li><router-link to="/blogs">Blogs</router-link></li>
      <li><router-link to="/interests">Interests</router-link></li>
    </ul>
  </nav>
</template>

<style scoped>
.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 4rem;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
  transition: box-shadow 0.3s;
}

.site-nav--scrolled {
  box-shadow: var(--shadow);
}

.nav-logo {
  font-family: "DM Serif Display", serif;
  font-size: 1.3rem;
  color: var(--blue-500);
  text-decoration: none;
  letter-spacing: -0.02em;
}

.nav-links {
  display: flex;
  gap: 2.2rem;
  list-style: none;
}

.nav-links a {
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-mid);
  letter-spacing: 0.03em;
  position: relative;
  transition: color 0.25s;
}

.nav-links a::after {
  content: "";
  position: absolute;
  bottom: -3px;
  left: 0;
  width: 0;
  height: 1.5px;
  background: var(--blue-500);
  transition: width 0.3s;
}

.nav-links a:hover {
  color: var(--blue-500);
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-item--dropdown {
  position: relative;
}

.nav-dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translate(-50%, -6px);
  min-width: 160px;
  margin-top: 0.9rem;
  padding: 0.5rem;
  list-style: none;
  background: #fff;
  border: 1px solid var(--border);
  border-radius: 10px;
  box-shadow: var(--shadow-lg);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
}

.nav-dropdown::before {
  content: "";
  position: absolute;
  top: -0.9rem;
  left: 0;
  right: 0;
  height: 0.9rem;
}

.nav-item--dropdown:hover .nav-dropdown,
.nav-item--dropdown:focus-within .nav-dropdown {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translate(-50%, 0);
}

.nav-dropdown li {
  white-space: nowrap;
}

.nav-dropdown li a {
  display: block;
  padding: 0.5rem 0.85rem;
}

.nav-dropdown li a::after {
  display: none;
}

@media (max-width: 900px) {
  .site-nav {
    padding: 1rem 1.5rem;
  }

  .nav-links {
    gap: 1.4rem;
  }
}

@media (max-width: 600px) {
  .nav-links {
    gap: 1rem;
  }

  .nav-links a {
    font-size: 0.8rem;
  }
}
</style>
