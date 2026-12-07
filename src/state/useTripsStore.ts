import { defineStore } from "pinia";
import type { Trip } from "@/App.vue";
import { computed, ref, watch } from "vue";

const STORAGE_KEY = 'trips';

function loadTrips(): Trip[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
        return [];
    }
    try {
        return JSON.parse(raw) as Trip[];
    } catch {
        return [];
    }
}

export const useTripsStore = defineStore('trips', () => {
    const trips = ref<Trip[]>(loadTrips());

    watch(trips, (newTrips) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTrips));
    }, { deep: true });

    const tripsInFuture = computed(() =>
        trips.value.filter(({ date }) => date > '2026-11-23')
    );

    function getTripById(id: number): Trip | undefined {
        return trips.value.find((trip) => trip.id === id);
    }

    function addTrip(trip: Trip) {
        trips.value.push(trip);
    }

    function removeTrip(id: number) {
        trips.value = trips.value.filter((trip) => trip.id !== id);
    }

    return { trips, tripsInFuture, getTripById, addTrip, removeTrip };
})