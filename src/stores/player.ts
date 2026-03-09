import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useConnectionStore } from './connection'
import type { Song } from '@/api/subsonic'

export const usePlayerStore = defineStore('player', () => {
  const connection = useConnectionStore()

  const queue = ref<Song[]>([])
  const currentIndex = ref(-1)
  const playing = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(1)

  const audio = new Audio()

  const currentSong = computed(() =>
    currentIndex.value >= 0 && currentIndex.value < queue.value.length
      ? queue.value[currentIndex.value]
      : null
  )

  const hasNext = computed(() => currentIndex.value < queue.value.length - 1)
  const hasPrev = computed(() => currentIndex.value > 0)

  const progress = computed(() =>
    duration.value > 0 ? currentTime.value / duration.value : 0
  )

  audio.addEventListener('timeupdate', () => {
    currentTime.value = audio.currentTime
  })

  audio.addEventListener('loadedmetadata', () => {
    duration.value = audio.duration
  })

  audio.addEventListener('ended', () => {
    if (hasNext.value) {
      next()
    } else {
      playing.value = false
    }
  })

  audio.addEventListener('play', () => { playing.value = true })
  audio.addEventListener('pause', () => { playing.value = false })

  watch(volume, (v) => { audio.volume = v })

  function playSong(song: Song) {
    queue.value = [song]
    currentIndex.value = 0
    loadAndPlay()
  }

  function playAlbum(songs: Song[], startIndex = 0) {
    queue.value = [...songs]
    currentIndex.value = startIndex
    loadAndPlay()
  }

  function addToQueue(song: Song) {
    queue.value.push(song)
    if (currentIndex.value === -1) {
      currentIndex.value = 0
      loadAndPlay()
    }
  }

  function loadAndPlay() {
    const song = currentSong.value
    if (!song) return
    const url = connection.api.streamUrl(song.id)
    audio.src = url
    audio.play()
    connection.api.scrobble(song.id).catch(() => {})
  }

  function togglePlay() {
    if (!currentSong.value) return
    if (playing.value) {
      audio.pause()
    } else {
      audio.play()
    }
  }

  function next() {
    if (!hasNext.value) return
    currentIndex.value++
    loadAndPlay()
  }

  function prev() {
    if (audio.currentTime > 3) {
      audio.currentTime = 0
      return
    }
    if (!hasPrev.value) return
    currentIndex.value--
    loadAndPlay()
  }

  function seek(fraction: number) {
    if (duration.value > 0) {
      audio.currentTime = fraction * duration.value
    }
  }

  function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60)
    const s = Math.floor(seconds % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return {
    queue, currentIndex, playing, currentTime, duration, volume, currentSong,
    hasNext, hasPrev, progress,
    playSong, playAlbum, addToQueue, togglePlay, next, prev, seek, formatTime,
  }
})
