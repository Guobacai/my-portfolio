<script setup>
const props = defineProps({
  title: String,
  subTitle: String,
  startYear: String,
  endYear: String,
  hideStartYear: {
    type: Boolean,
    default: false
  },
  hideEndYear: {
    type: Boolean,
    default: false
  },
  highlight: Boolean,
  mode: {
    type: String,
    default: 'normal',
    validator: (value) => ['normal', 'compact'].includes(value)
  }
})
</script>

<template>
  <div
    :class="[
      'timeline',
      `timeline--${mode}`
    ]"
  >
    <div
      v-if="mode === 'normal'"
      class="timeline__indicators"
    >
      <div class="timeline__years">
        <span v-if="!hideStartYear">{{ startYear }}</span>
        <span v-if="!hideEndYear">{{ endYear }}</span>
      </div>
      <div class="timeline__dot-container">
        <div v-if="!hideStartYear" class="timeline__dot"></div>
        <div v-if="!hideEndYear" class="timeline__dot"></div>
      </div>
      <div class="timeline__line"></div>
    </div>
    <div v-else-if="mode === 'compact'">
      {{ startYear }} - {{ endYear }}
    </div>
    <div class="msg-block">
      <div class="msg-block__title">{{ title }}</div>
      <div class="msg-block__sub-title">{{ subTitle }}</div>
      <div class="msg-block__body">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  .msg-block {
    padding: 0 0 20px 0;
  }

  .msg-block__title {
    font-weight: bold;
  }

  .msg-block__sub-title {
    font-style: italic;
  }

  .msg-block__body {
    max-width: 500px;
    border: 1px solid black;
    border-radius: 10px;
    padding: 5px;
    margin-top: 10px;
  }

  .timeline--normal {
    display: flex;
    justify-content: center;
  }

  .timeline--compact {
    display: flex;
    flex-direction: column;
  }

  .timeline__indicators {
    display: flex;
  }

  .timeline__years {
    display: flex;
    flex-direction: column-reverse;
    justify-content: space-between;
    margin-right: 10px;
    width: 60px;
  }

  .timeline__dot-container {
    display: flex;
    flex-direction: column-reverse;
    justify-content: space-between;
    margin-right: -10px;
  }

  .timeline__dot {
    width: 15px;
    height: 15px;
    border: 1px solid var(--momo-ft-color);
    border-radius: 51%;
    background-color: var(--momo-ft-color);
  }

  .timeline__line {
    border-right: 2px solid var(--momo-ft-color);
    margin-right: 20px;
  }
</style>
