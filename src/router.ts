import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'menu', component: () => import('@/views/MainMenu.vue') },
  { path: '/artists', name: 'artists', component: () => import('@/views/ArtistsView.vue') },
  { path: '/artist/:id', name: 'artist', component: () => import('@/views/ArtistView.vue') },
  { path: '/albums', name: 'albums', component: () => import('@/views/AlbumsView.vue') },
  { path: '/album/:id', name: 'album', component: () => import('@/views/AlbumView.vue') },
  { path: '/songs', name: 'songs', component: () => import('@/views/SongsView.vue') },
  { path: '/playlists', name: 'playlists', component: () => import('@/views/PlaylistsView.vue') },
  { path: '/playlist/:id', name: 'playlist', component: () => import('@/views/PlaylistView.vue') },
  { path: '/search', name: 'search', component: () => import('@/views/SearchView.vue') },
  { path: '/now-playing', name: 'now-playing', component: () => import('@/views/NowPlaying.vue') },
  { path: '/settings', name: 'settings', component: () => import('@/views/SettingsView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
