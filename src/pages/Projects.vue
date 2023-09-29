<script setup>
import { inject } from 'vue'
import Card from '../components/Card.vue'

const shouldBeCompactView = inject('shouldBeCompactView')
</script>

<template>
  <div class="side-projects">
    <Card class="side-projects__card">
      <template v-slot:title>
        <div>
          How-to-vue
          <a href="https://github.com/Guobacai/howtovue" target="_blank">
            <it-icon name="launch" outlined />
          </a>
        </div>
        <div>
          <it-tag type="success">In Progress</it-tag>
        </div>
      </template>
      <div>
        <p>My team decided to migrate our code base from MarionetteJS to Vue around 2018. At that time, Vue 2 just started attracting more eyeballs in the community.</p>
        <p>After worked on a major new feature built completely by Vue, I found myself had many misunderstanding on some important concepts of Vue. Inspired by this website and hard to find solid article of explaining how Vue works in English, I started reading the source code of Vue 2.</p>
        <p>It took some time to understand the code piece by piece, especially, when you must understand the intention behind the code. The result of this work is "How-to-vue".</p>
        <p>Not only is the a place where I can refresh my memory about Vue, but also I hope this can help more developers to use Vue in correct way.</p>
      </div>
    </Card>
  </div>
</template>

<style scoped lang="scss">
  .side-projects__card {
    max-width: 500px;
    margin: auto;

    p {
      margin-bottom: 10px;
    }
  }
</style>
