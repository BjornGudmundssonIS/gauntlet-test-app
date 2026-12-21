<script setup>
import { ref, onMounted } from 'vue';

const data = ref(null);
const error = ref(null);
const loading = ref(false);

async function fetchTime() {
  loading.value = true;
  error.value = null;
  try {
    const res = await fetch('/api/time');
    if (!res.ok) throw new Error(`Server responded with ${res.status}`);
    data.value = await res.json();
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

onMounted(fetchTime);
</script>

<template>
  <main class="card">
    <h1>Server Time</h1>

    <p v-if="error" class="error">Could not fetch time: {{ error }}</p>

    <template v-else-if="data">
      <p class="day">{{ data.day }}</p>
      <p class="date">{{ data.date }}</p>
      <p class="time">{{ data.time }}</p>
      <p class="tz">{{ data.timezone }}</p>
    </template>

    <p v-else>Loading…</p>

    <button :disabled="loading" @click="fetchTime">
      {{ loading ? 'Fetching…' : 'Refresh' }}
    </button>
  </main>
</template>

<style>
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #f4f5f7;
  color: #1f2328;
}
.card {
  background: #fff;
  padding: 2rem 3rem;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
}
h1 { margin-top: 0; font-size: 1.25rem; color: #57606a; }
.day { font-size: 2rem; font-weight: 600; margin: 0.25rem 0; }
.date { font-size: 1.1rem; margin: 0.25rem 0; }
.time { font-size: 2.5rem; font-variant-numeric: tabular-nums; margin: 0.5rem 0; }
.tz { color: #57606a; margin: 0 0 1rem; }
.error { color: #cf222e; }
button {
  padding: 0.5rem 1.25rem;
  border: none;
  border-radius: 6px;
  background: #42b883;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
}
button:disabled { opacity: 0.6; cursor: default; }
</style>
