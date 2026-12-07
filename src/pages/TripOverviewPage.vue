<script setup lang="ts">
import TripList from '@/components/TripList.vue';
import { RouterLink } from 'vue-router';
</script>

<template>
    <h2>Trip Overview</h2>
    <TripList />
    <RouterLink :to="{ name: 'form' }">Add a new trip</RouterLink>
</template>

<style scoped></style>