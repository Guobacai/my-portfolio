<script setup>
import { ref } from "vue";

const topics = [
  { id: "investment", label: "Investment" },
];

const active = ref(topics[0]?.id ?? null);

const content = {
  investment: {
    title: "Rocket Lab",
    ticker: "RKLB",
    blurb:
      "A launch and space systems company I've been following closely — from small-satellite launch with Electron to their push into medium-lift with Neutron and end-to-end spacecraft manufacturing.",
  },
};

function select(id) {
  active.value = id;
}
</script>

<template>
  <div class="interests-page">
    <aside class="interests-nav">
      <div class="interests-nav-label">My Interests</div>
      <ul>
        <li v-for="topic in topics" :key="topic.id">
          <button
            type="button"
            :class="['nav-item', { 'nav-item--active': active === topic.id }]"
            @click="select(topic.id)"
          >
            {{ topic.label }}
          </button>
        </li>
      </ul>
    </aside>

    <main class="interests-content">
      <router-link
        v-if="active === 'investment'"
        to="/interests/investment/rocketlab"
        class="investment-card"
      >
        <div class="section-label">Investment</div>
        <h2 class="investment-title">{{ content.investment.title }}</h2>
        <div class="investment-ticker">{{ content.investment.ticker }}</div>
        <p class="investment-blurb">{{ content.investment.blurb }}</p>
      </router-link>
      <div v-else class="empty-state">
        <p>Select a topic on the left to learn more.</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.interests-page {
  display: flex;
  min-height: 100vh;
  padding-top: 5.5rem;
}

.interests-nav {
  width: 240px;
  flex-shrink: 0;
  padding: 2.5rem 1.5rem;
  border-right: 1px solid var(--border);
}

.interests-nav-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-light);
  margin-bottom: 1.2rem;
}

.interests-nav ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.nav-item {
  width: 100%;
  text-align: left;
  background: none;
  border: none;
  border-radius: 8px;
  padding: 0.65rem 0.9rem;
  font-family: "DM Sans", sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-mid);
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.nav-item:hover {
  background: var(--blue-50);
  color: var(--blue-700);
}

.nav-item--active {
  background: var(--blue-500);
  color: #ffffff;
}

.interests-content {
  flex: 1;
  padding: 3rem 4rem;
}

.section-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--blue-500);
  margin-bottom: 0.5rem;
}

.investment-card {
  display: block;
  max-width: 520px;
  padding: 2rem 2.2rem;
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
  text-decoration: none;
  cursor: pointer;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
}

.investment-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.investment-title {
  font-family: "DM Serif Display", serif;
  font-size: 2rem;
  color: var(--text-dark);
}

.investment-ticker {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.85rem;
  color: var(--text-light);
  margin-top: 0.3rem;
  margin-bottom: 1rem;
}

.investment-blurb {
  color: var(--text-mid);
  line-height: 1.6;
}

.empty-state {
  color: var(--text-light);
  font-size: 0.95rem;
}

@media (max-width: 700px) {
  .interests-page {
    flex-direction: column;
  }

  .interests-nav {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border);
    padding: 1.5rem;
  }

  .interests-content {
    padding: 2rem 1.5rem;
  }
}
</style>
