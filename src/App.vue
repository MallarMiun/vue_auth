<template>
  <Header />
    <main>
      <RouterView />
    </main>
    <Footer />
</template>

<script setup>
  import Header from './components/Header.vue';
  import Footer from './components/Footer.vue';
</script>

<style scoped>
main {
  max-width: 900px;
  margin: 30px auto;
  padding: 0 20px;
  min-height: 74vh;
}
</style>
