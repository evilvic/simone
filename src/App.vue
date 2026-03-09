<script setup lang="ts">
import { usePlayerStore } from '@/stores/player'
import { useConnectionStore } from '@/stores/connection'
import { useRouter } from 'vue-router'
import { onMounted } from 'vue'

const player = usePlayerStore()
const connection = useConnectionStore()
const router = useRouter()

onMounted(() => {
  connection.testConnection()
})

function onMenuClick() {
  if (router.currentRoute.value.name === 'menu') return
  router.back()
}

function onPrevClick() {
  player.prev()
}

function onNextClick() {
  player.next()
}

function onPlayPauseClick() {
  if (player.currentSong) {
    player.togglePlay()
  }
}

function onSelectClick() {
  // The views handle selection via their own logic
  // Center button navigates to now-playing if music is playing
  if (player.currentSong) {
    router.push('/now-playing')
  }
}
</script>

<template>
  <div class="device">
    <div class="screen">
      <div class="screen-header">
        <span class="title">simone</span>
        <span class="status">
          <span v-if="player.playing" class="play-indicator">▶</span>
          <span class="battery"><span class="battery-fill"></span></span>
        </span>
      </div>

      <div class="screen-content">
        <router-view />
      </div>

      <div v-if="player.currentSong && $route.name !== 'now-playing'" class="now-playing-bar">
        <span class="play-indicator">{{ player.playing ? '▶' : '❚❚' }}</span>
        <span class="song-info">
          {{ player.currentSong.title }} — {{ player.currentSong.artist }}
        </span>
      </div>
    </div>

    <div class="wheel-container">
      <div class="click-wheel">
        <button class="wheel-button top" @click="onMenuClick">MENU</button>
        <button class="wheel-button left" @click="onPrevClick">◀◀</button>
        <button class="wheel-button right" @click="onNextClick">▶▶</button>
        <button class="wheel-button bottom" @click="onPlayPauseClick">▶❚❚</button>
        <button class="center-button" @click="onSelectClick"></button>
      </div>
    </div>
  </div>
</template>
