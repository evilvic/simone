<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import type { Artist, Album } from '@/api/subsonic'

const route = useRoute()
const router = useRouter()
const connection = useConnectionStore()
const artist = ref<Artist | null>(null)
const albums = ref<Album[]>([])
const loading = ref(true)
const selectedIndex = ref(0)

onMounted(async () => {
  try {
    const data = await connection.api.getArtist(route.params.id as string)
    artist.value = data.artist
    albums.value = data.artist.album || []
  } catch (e) {
    console.error('Failed to load artist', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else-if="!artist" class="empty-state">Artist not found</div>
  <ul v-else class="menu-list">
    <li
      v-for="(album, i) in albums"
      :key="album.id"
      class="menu-item"
      :class="{ selected: selectedIndex === i }"
      @mouseenter="selectedIndex = i"
      @click="router.push(`/album/${album.id}`)"
    >
      <span>{{ album.name }}</span>
      <span class="meta">{{ album.year || '' }}</span>
    </li>
  </ul>
</template>
