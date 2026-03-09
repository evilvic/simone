<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selectedIndex = ref(0)

const items = [
  { label: 'Artists', route: '/artists' },
  { label: 'Albums', route: '/albums' },
  { label: 'Songs', route: '/songs' },
  { label: 'Playlists', route: '/playlists' },
  { label: 'Search', route: '/search' },
  { label: 'Now Playing', route: '/now-playing' },
  { label: 'Settings', route: '/settings' },
]

function navigate(route: string) {
  router.push(route)
}
</script>

<template>
  <ul class="menu-list">
    <li
      v-for="(item, i) in items"
      :key="item.label"
      class="menu-item"
      :class="{ selected: selectedIndex === i }"
      @mouseenter="selectedIndex = i"
      @click="navigate(item.route)"
    >
      <span>{{ item.label }}</span>
      <span class="arrow">▶</span>
    </li>
  </ul>
</template>
