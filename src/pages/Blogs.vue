<script setup>
import { ref } from "vue";

const posts = [
  {
    id: "how-to-vue",
    title: "How Vue Reactivity Works",
    blurb:
      "A deep dive into Vue 2's reactivity system, from raw data to watchers.",
    url: "/blogs/how-to-vue/index.html",
  },
];

const active = ref(posts[0]?.id ?? null);

function select(id) {
  active.value = id;
}
</script>

<template>
  <div class="blogs-page">
    <aside class="blogs-nav">
      <div class="blogs-nav-label">Blogs</div>
      <ul>
        <li v-for="post in posts" :key="post.id">
          <button
            type="button"
            :class="['nav-item', { 'nav-item--active': active === post.id }]"
            @click="select(post.id)"
          >
            {{ post.title }}
          </button>
        </li>
      </ul>
    </aside>

    <main class="blogs-content">
      <template v-for="post in posts" :key="post.id">
        <iframe
          v-if="active === post.id"
          class="blog-frame"
          :src="post.url"
          :title="post.title"
        />
      </template>
      <div v-if="!active" class="empty-state">
        <p>Select a post on the left to start reading.</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.blogs-page {
  display: flex;
  min-height: 100vh;
  padding-top: 5.5rem;
}

.blogs-nav {
  width: 240px;
  flex-shrink: 0;
  padding: 2.5rem 1.5rem;
  border-right: 1px solid var(--border);
}

.blogs-nav-label {
  font-family: "JetBrains Mono", monospace;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-light);
  margin-bottom: 1.2rem;
}

.blogs-nav ul {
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

.blogs-content {
  flex: 1;
  padding: 2rem;
  display: flex;
}

.blog-frame {
  flex: 1;
  width: 100%;
  border: 1px solid var(--border);
  border-radius: 16px;
  box-shadow: var(--shadow);
  background: #ffffff;
}

.empty-state {
  color: var(--text-light);
  font-size: 0.95rem;
}

@media (max-width: 700px) {
  .blogs-page {
    flex-direction: column;
  }

  .blogs-nav {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border);
    padding: 1.5rem;
  }

  .blogs-content {
    padding: 1.5rem;
  }
}
</style>
