<script setup lang="ts">
import { usePlayerStore } from '@/stores/player'
import { computed } from 'vue'

const player = usePlayerStore()

const trackInfo = computed(() => {
  const idx = player.currentIndex + 1
  const total = player.queue.length
  return `${idx} of ${total}`
})
</script>

<template>
  <div v-if="!player.currentSong" class="empty-state">No song playing</div>
  <div v-else class="now-playing-screen">
    <div class="np-track-info">{{ trackInfo }}</div>
    <div class="np-meta">
      <div class="np-title">{{ player.currentSong.title }}</div>
      <div class="np-artist">{{ player.currentSong.artist }}</div>
      <div class="np-album">{{ player.currentSong.album }}</div>
    </div>
    <div class="np-progress">
      <div class="np-bar" @click.stop="(e: MouseEvent) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
        player.seek((e.clientX - rect.left) / rect.width)
      }">
        <div class="np-bar-diamond" :style="{ left: `${player.progress * 100}%` }"></div>
        <div class="np-bar-fill" :style="{ width: `${player.progress * 100}%` }"></div>
      </div>
      <div class="np-times">
        <span>{{ player.formatTime(player.currentTime) }}</span>
        <span>-{{ player.formatTime(player.duration - player.currentTime) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.now-playing-screen {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 10px 16px 12px;
  color: var(--screen-text);
  text-align: center;
}

.np-track-info {
  font-size: 10px;
  opacity: 0.6;
}

.np-meta {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 0;
}

.np-title {
  font-size: 15px;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.np-artist {
  font-size: 13px;
  margin-top: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.np-album {
  font-size: 11px;
  margin-top: 4px;
  opacity: 0.6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.np-progress {
  width: 100%;
  flex-shrink: 0;
}

.np-bar {
  width: 100%;
  height: 8px;
  background: rgba(45, 51, 25, 0.25);
  border-radius: 4px;
  position: relative;
  cursor: pointer;
}

.np-bar-fill {
  height: 100%;
  background: rgba(45, 51, 25, 0.5);
  border-radius: 4px;
}

.np-bar-diamond {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%) rotate(45deg);
  width: 10px;
  height: 10px;
  background: var(--screen-text);
  z-index: 1;
}

.np-times {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  margin-top: 4px;
}
</style>
