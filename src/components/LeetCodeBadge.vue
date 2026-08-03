<script setup>
import { ref, onMounted } from "vue";

const username = "guobacai";
const stats = ref(null);
const failed = ref(false);
const loading = ref(true);

onMounted(async () => {
  try {
    const res = await fetch(`https://leetcode-stats.tashif.codes/${username}`);
    const data = await res.json();
    if (data.status !== "success") throw new Error("Bad response");
    stats.value = data;
  } catch (e) {
    console.error("Could not load LeetCode stats", e);
    failed.value = true;
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <a
    class="leetcode-badge"
    :href="`https://leetcode.com/u/${username}/`"
    target="_blank"
    rel="noopener"
  >
    <div class="leetcode-badge-header">
      <span class="leetcode-dot"></span>
      LeetCode
    </div>

    <div v-if="loading" class="leetcode-status">Loading…</div>
    <div v-else-if="failed" class="leetcode-status">View Profile →</div>
    <template v-else>
      <div class="leetcode-solved">
        {{ stats.totalSolved
        }}<span class="leetcode-total">/ {{ stats.totalQuestions }}</span>
      </div>
      <div class="leetcode-bar">
        <div
          class="leetcode-bar-fill"
          :style="{
            width: (stats.totalSolved / stats.totalQuestions) * 100 + '%',
          }"
        ></div>
      </div>
      <div class="leetcode-breakdown">
        <span>E {{ stats.easySolved }}</span>
        <span>M {{ stats.mediumSolved }}</span>
        <span>H {{ stats.hardSolved }}</span>
      </div>
    </template>
  </a>
</template>

<style scoped>
.leetcode-badge {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 190px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 1rem 1.2rem;
  text-decoration: none;
  box-shadow: var(--shadow);
  backdrop-filter: blur(10px);
  transition:
    box-shadow 0.25s,
    transform 0.25s,
    border-color 0.25s;
}

.leetcode-badge:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
  border-color: var(--blue-200);
}

.leetcode-badge-header {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--blue-400);
}

.leetcode-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--blue-500);
  box-shadow: 0 0 0 3px var(--blue-100);
}

.leetcode-status {
  font-size: 0.82rem;
  color: var(--text-light);
}

.leetcode-solved {
  font-family: "DM Serif Display", serif;
  font-size: 1.6rem;
  color: var(--blue-900);
  line-height: 1;
}

.leetcode-total {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.85rem;
  font-weight: 400;
  color: var(--text-light);
  margin-left: 0.2rem;
}

.leetcode-bar {
  height: 5px;
  background: var(--blue-100);
  border-radius: 10px;
  overflow: hidden;
}

.leetcode-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--blue-400), var(--blue-500));
  border-radius: 10px;
}

.leetcode-breakdown {
  display: flex;
  gap: 0.7rem;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  color: var(--text-mid);
}
</style>
