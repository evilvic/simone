<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import type { Artist } from '@/api/subsonic'

const router = useRouter()
const connection = useConnectionStore()
const artists = ref<Artist[]>([])
const loading = ref(true)
const selectedIndex = ref(0)

onMounted(async () => {
  try {
    const data = await connection.api.getArtists()
    artists.value = data.artists.index.flatMap(idx => idx.artist)
  } catch (e) {
    console.error('Failed to load artists', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else-if="artists.length === 0" class="empty-state">No artists found</div>
  <ul v-else class="menu-list">
    <li
      v-for="(artist, i) in artists"
      :key="artist.id"
      class="menu-item"
      :class="{ selected: selectedIndex === i }"
      @mouseenter="selectedIndex = i"
      @click="router.push(`/artist/${artist.id}`)"
    >
      <span>{{ artist.name }}</span>
      <span class="arrow">▶</span>
    </li>
  </ul>
</template>
