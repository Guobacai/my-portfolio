<script setup>
</script>

<template>
  <div class="card">
    <div class="card__title">
      <slot name="title"></slot>
    </div>
    <div class="card__body">
      <slot></slot>
    </div>
  </div>  
</template>

<style scoped>
  .card__title {
    font-size: 24px;
    margin-bottom: 20px;
  }
</style>
