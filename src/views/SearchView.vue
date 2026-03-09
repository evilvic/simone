<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connection'
import { usePlayerStore } from '@/stores/player'
import type { Artist, Album, Song } from '@/api/subsonic'

const router = useRouter()
const connection = useConnectionStore()
const player = usePlayerStore()
const query = ref('')
const artists = ref<Artist[]>([])
const albums = ref<Album[]>([])
const songs = ref<Song[]>([])
const searched = ref(false)

let debounceTimer: ReturnType<typeof setTimeout>

function onInput() {
  clearTimeout(debounceTimer)
  if (!query.value.trim()) {
    artists.value = []
    albums.value = []
    songs.value = []
    searched.value = false
    return
  }
  debounceTimer = setTimeout(search, 400)
}

async function search() {
  if (!query.value.trim()) return
  try {
    const data = await connection.api.search3(query.value)
    artists.value = data.searchResult3.artist || []
    albums.value = data.searchResult3.album || []
    songs.value = data.searchResult3.song || []
    searched.value = true
  } catch (e) {
    console.error('Search failed', e)
  }
}

function playSong(song: Song) {
  player.playSong(song)
  router.push('/now-playing')
}
</script>

<template>
  <div>
    <div class="search-input">
      <input
        v-model="query"
        @input="onInput"
        placeholder="Search..."
        autofocus
      />
    </div>
    <div class="screen-content">
      <div v-if="!searched" class="empty-state">Type to search</div>
      <div v-else-if="artists.length === 0 && albums.length === 0 && songs.length === 0" class="empty-state">No results</div>
      <div v-else>
        <template v-if="artists.length > 0">
          <div class="search-section-title">Artists</div>
          <ul class="menu-list">
            <li
              v-for="artist in artists"
              :key="artist.id"
              class="menu-item"
              @click="router.push(`/artist/${artist.id}`)"
            >
              <span>{{ artist.name }}</span>
              <span class="arrow">▶</span>
            </li>
          </ul>
        </template>
        <template v-if="albums.length > 0">
          <div class="search-section-title">Albums</div>
          <ul class="menu-list">
            <li
              v-for="album in albums"
              :key="album.id"
              class="menu-item"
              @click="router.push(`/album/${album.id}`)"
            >
              <span>{{ album.name }}</span>
              <span class="meta">{{ album.artist }}</span>
            </li>
          </ul>
        </template>
        <template v-if="songs.length > 0">
          <div class="search-section-title">Songs</div>
          <ul class="menu-list">
            <li
              v-for="song in songs"
              :key="song.id"
              class="menu-item"
              @click="playSong(song)"
            >
              <span>{{ song.title }}</span>
              <span class="meta">{{ song.artist }}</span>
            </li>
          </ul>
        </template>
      </div>
    </div>
  </div>
</template>
