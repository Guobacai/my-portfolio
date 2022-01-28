<script setup>
  import { computed } from 'vue';

  const props = defineProps({
    items: {
      type: Array,
      default: () => []
    },
    direction: {
      type: String,
      default: 'vertical',
      validator: (value) => ['horizontal', 'vertical'].includes(value)
    }
  });

  const listDirectionMapping = {
    horizontal: 'row',
    vertical: 'column'
  };
  const listDirection = computed(() => listDirectionMapping[props.direction])
</script>

<template>
  <div class="base-list">
    <div
      v-for="(item, index) in items"
      :key="index"
    >
      <slot :item="item" :index="index" />
    </div>
  </div>  
</template>

<style scoped>
  .base-list {
    display: flex;
    flex-direction: v-bind(listDirection);
  }
</style>
