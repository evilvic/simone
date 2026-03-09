<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import type { Album } from '@/api/subsonic'

const router = useRouter()
const connection = useConnectionStore()
const albums = ref<Album[]>([])
const loading = ref(true)
const selectedIndex = ref(0)

onMounted(async () => {
  try {
    const data = await connection.api.getAlbumList2('alphabeticalByName', 500)
    albums.value = data.albumList2.album || []
  } catch (e) {
    console.error('Failed to load albums', e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div v-if="loading" class="loading">Loading...</div>
  <div v-else-if="albums.length === 0" class="empty-state">No albums found</div>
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
      <span class="meta">{{ album.artist }}</span>
    </li>
  </ul>
</template>
