<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import type { Playlist } from '@/api/subsonic'

const router = useRouter()
const connection = useConnectionStore()
const playlists = ref<Playlist[]>([])
const loading = ref(true)
const selectedIndex = ref(0)

onMounted(async () => {
  try {
    const data = await connection.api.getPlaylists()
    playlists.value = data.playlists.playlist || []
  } catch (e) {
    console.error('Failed to load playlists', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else-if="playlists.length === 0" class="empty-state">No playlists</div>
  <ul v-else class="menu-list">
    <li
      v-for="(pl, i) in playlists"
      :key="pl.id"
      class="menu-item"
      :class="{ selected: selectedIndex === i }"
      @mouseenter="selectedIndex = i"
      @click="router.push(`/playlist/${pl.id}`)"
    >
      <span>{{ pl.name }}</span>
      <span class="meta">{{ pl.songCount }} songs</span>
    </li>
  </ul>
</template>
