<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import { usePlayerStore } from '@/stores/player'
import type { Song } from '@/api/subsonic'

const route = useRoute()
const router = useRouter()
const connection = useConnectionStore()
const player = usePlayerStore()
const name = ref('')
const songs = ref<Song[]>([])
const loading = ref(true)
const selectedIndex = ref(0)

onMounted(async () => {
  try {
    const data = await connection.api.getPlaylist(route.params.id as string)
    name.value = data.playlist.name
    songs.value = data.playlist.entry || []
  } catch (e) {
    console.error('Failed to load playlist', e)
  } finally {
    loading.value = false
  }
})

function playSong(index: number) {
  player.playAlbum(songs.value, index)
  router.push('/now-playing')
}
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else-if="songs.length === 0" class="empty-state">Empty playlist</div>
  <ul v-else class="menu-list">
    <li
      v-for="(song, i) in songs"
      :key="song.id"
      class="menu-item"
      :class="{ selected: selectedIndex === i }"
      @mouseenter="selectedIndex = i"
      @click="playSong(i)"
    >
      <span>{{ song.title }}</span>
      <span class="meta">{{ song.artist }}</span>
    </li>
  </ul>
</template>
