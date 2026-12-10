<script setup>
import DateSelector from "../components/DateSelector.vue";
import NasaImage from "../components/NasaImage.vue";
</script>

<template>
  <div class="home">
    <h1>{{ $t("views.home_view.nasa_daily") }}</h1>
    <date-selector />
    <nasa-image />
  </div>
</template>

<style scoped>
h1 {
  font-size: clamp(1.75rem, 7vw, 3rem);
  line-height: 1.2;
  margin: 0.5rem 0;
}
@media (min-width: 1024px) {
  .home {
    min-height: 100vh;
    align-items: center;
  }
}
</style>