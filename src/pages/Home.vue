<script setup>
  import BaseList from '../components/BaseList.vue'
</script>

<template>
 <div class="home-page">
  <div class="home-page__self-photo">
    <it-avatar src="./public/assets/img/selfy-full-size.jpeg" size="180px" />
  </div>
  <div class="home-page__self-intro">
    <p class="self-intro__primary">
      Code & Life
    </p>
    <p>Hello, my name is Jigang Li</p>
  </div>
 </div> 
</template>

<style scoped>
  .home-page {
    display: flex;
    justify-content: center;
    flex-direction: column;
    color: var(--momo-ft-color);
    padding-top: 50px;
  }

  .home-page__self-photo {
    display: flex;
    justify-content: center;
  }

  .home-page__self-intro {
    text-align: center;
    font-weight: bold;
    color: #5274ff;
    padding: 20px 0;
  }

  .home-page__navs {
    display: flex;
    justify-content: center;
  }

  .home-page__navs-item {
    display: flex;
    align-items: center;
    padding: 0 10px;
  }

  .self-intro__primary {
    font-size: 24px;
  }
</style>
