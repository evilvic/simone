<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import { usePlayerStore } from '@/stores/player'
import type { Album, Song } from '@/api/subsonic'

const route = useRoute()
const router = useRouter()
const connection = useConnectionStore()
const player = usePlayerStore()
const album = ref<Album | null>(null)
const songs = ref<Song[]>([])
const loading = ref(true)
const selectedIndex = ref(0)

onMounted(async () => {
  try {
    const data = await connection.api.getAlbum(route.params.id as string)
    album.value = data.album
    songs.value = data.album.song || []
  } catch (e) {
    console.error('Failed to load album', e)
  } finally {
    loading.value = false
  }
})

function playSong(index: number) {
  player.playAlbum(songs.value, index)
  router.push('/now-playing')
}

function formatDuration(seconds?: number): string {
  if (!seconds) return ''
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else-if="!album" class="empty-state">Album not found</div>
  <ul v-else class="menu-list">
    <li
      v-for="(song, i) in songs"
      :key="song.id"
      class="menu-item"
      :class="{ selected: selectedIndex === i }"
      @mouseenter="selectedIndex = i"
      @click="playSong(i)"
    >
      <span>{{ song.track ? `${song.track}. ` : '' }}{{ song.title }}</span>
      <span class="meta">{{ formatDuration(song.duration) }}</span>
    </li>
  </ul>
</template>
