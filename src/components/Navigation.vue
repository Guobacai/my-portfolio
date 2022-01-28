<script setup>
import { ref, watch } from 'vue'

const emit = defineEmits(['theme-changed'])

const themeName = ref('wb_sunny');

watch(themeName, (value) => {
  emit('theme-changed', value);
})

function navigateWebsite(url) {
  window.location = url;
}
</script>

<template>
  <nav class="top-navigation">
    <div class="top-navigation__left">
      <div class="top-navigation__nav-item-list">
        <div
          class="top-navigation__nav-item"
          @click="navigateWebsite('/#/')"
        >
          <it-icon
            class="top-navigation__nav-item-icon"
            name="face"
            outlined
          />
          <span>hello</span>
        </div>
        <div
          class="top-navigation__nav-item"
          @click="navigateWebsite('/#/career')"
        >
          <it-icon
            class="top-navigation__nav-item-icon"
            name="work"
            outlined
          />
          <span>career</span>
        </div>
        <div
          class="top-navigation__nav-item"
          @click="navigateWebsite('/#/projects')"
        >
          <it-icon
            class="top-navigation__nav-item-icon"
            name="build"
            outlined
          />
          <span>projects</span>
        </div>
      </div>
      </div>
    <div class="top-navigation__middle"></div>
    <div class="top-navigation__right"></div>
  </nav>
</template>

<style scoped>
  .top-navigation {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    background: #f5f7f6;
    padding: 0 10px;
  }

  .top-navigation__left {
    display: flex;
    align-items: center;
  }

  .top-navigation__middle {
    display: flex;
    align-items: center;
  }

  .top-navigation__right {
    display: flex;
    align-items: center;
  }

  .top-navigation__nav-item-list {
    display: flex;
  }

  .top-navigation__nav-item {
    display: flex;
    font-weight: bold;
    padding: 0 20px;
  }

  .top-navigation__nav-item:hover {
    cursor: pointer;
    font-size: 20px;
  }

  .top-navigation__nav-item-icon {
    margin-right: 10px;
  }
</style>
