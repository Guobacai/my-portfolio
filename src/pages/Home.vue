<script setup>
import BaseList from '../components/BaseList.vue'
import avatarImg from '../assets/selfy-full-size.jpeg'
import { Storage } from 'aws-amplify'
import { ref, onMounted } from 'vue'

const imgUrlRef = ref('');

onMounted(async () => {
  
  imgUrlRef.value = await Storage.get("selfy-full-size.jpeg", {
      level: "public"
  });

  console.log('image url', imgUrlRef.value);

  // imgUrl = await Storage.get('selfy-full-size.jpeg'); 
});

</script>

<template>
 <div class="home-page">
  <div class="home-page__self-photo">
    <it-avatar :src="imgUrlRef" size="180px" />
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
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    color: var(--momo-ft-color);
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
