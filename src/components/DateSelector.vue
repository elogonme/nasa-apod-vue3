<script setup>
import { ref, computed, onMounted, watchEffect } from "vue";
import { useNasaImage } from "../stores/nasaImage";
import { useLocale } from "vuetify";

const { t } = useLocale();
import moment from "moment";

const store = useNasaImage();
// const title = ref(t("component.date_selector.select_date"));
const dateToGet = ref("");

const isDateToday = computed(
  () => moment().format("YYYY-MM-DD") === dateToGet.value
);

onMounted(() => {
  dateToGet.value = moment().format("YYYY-MM-DD");
  //   store.getImage(dateToGet.value);
});

watchEffect(() => {
  store.getImage(dateToGet.value);
});

const decrementDate = () => {
  dateToGet.value = moment(dateToGet.value)
    .subtract(1, "days")
    .format("YYYY-MM-DD");
};
const incrementDate = () => {
  if (isDateToday.value) return;
  dateToGet.value = moment(dateToGet.value).add(1, "days").format("YYYY-MM-DD");
};
</script>

<template>
  <h3>{{ t("component.date_selector.select_date") }}</h3>
  <form class="d-flex align-center justify-center">
    <v-btn
      class="mx-2"
      icon="mdi-chevron-left"
      small
      @click.prevent="decrementDate"
    ></v-btn>
    <input class="date-picker" type="date" v-model="dateToGet" />
    <v-btn
      class="mx-2"
      icon="mdi-chevron-right"
      small
      @click.prevent="incrementDate"
      :disabled="isDateToday"
    >
    </v-btn>
  </form>
</template>

<style scoped>
.btn {
  margin: 0 5px;
}
.date-picker {
  height: 32px;
  /* mobile browsers give date inputs a wide intrinsic width; let it shrink */
  min-width: 0;
  flex: 0 1 11rem;
  text-align: center;
}
</style>