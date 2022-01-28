<script setup>
import { ref, onMounted, onUnmounted, provide } from 'vue'
import Navigation from './components/Navigation.vue'

const themeName = ref(null)
const isCompacted = ref(false)

function handleThemeChanged(name) {
  themeName.value = name
}

function handleMediaQueryChanged(mql) {
  isCompacted.value = mql.matches
}

onMounted(() => {
  const mediaQueryList = window.matchMedia('(max-width: 500px)')
  // Set mode when the page is initially mounted.
  handleMediaQueryChanged(mediaQueryList)
  mediaQueryList.addEventListener('change', handleMediaQueryChanged)
});

onUnmounted(() => {
  mediaQueryList.removeEventListener('change', handleMediaQueryChanged)
})

provide('shouldBeCompactView', isCompacted);
</script>

<template>
  <div
    :class="[
      'momo-website',
      themeName === 'bedtime' ? 'momo-website--black-theme' : 'momo-website--white-theme'
    ]">
    <Navigation
      class="momo-website__top-nav"
      @theme-changed="handleThemeChanged"
    />
    <div class="momo-website__main-content">
      <router-view />
    </div>
  </div>
</template>

<style>
body {
  min-height: 100vh;
  margin: 0 auto;
  font-family: Sora, Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  height: 100%;
}
</style>

<style scoped>
  .momo-website {
    height: 100%;
    background-color: var(--momo-bg-color);
  }

  .momo-website__top-nav {
    position: sticky;
    top: 0;
    height: 60px;
    z-index: 1;
  }

  .momo-website__main-content {
    height: calc(100% - 60px);
    padding: 20px 10px;
  }

  .momo-website--black-theme {
    --momo-bg-color: black;
    --momo-ft-color: white;
    --bg-career-life-summary: #929496;
  }

  .momo-website--white-theme {
    --momo-bg-color: white;
    --momo-ft-color: black;
    --bg-career-life-summary: #79b8f7;
  }
</style>
