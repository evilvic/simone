import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { createSubsonicApi } from '@/api/subsonic'

export const useConnectionStore = defineStore('connection', () => {
  const server = ref(localStorage.getItem('simone:server') ?? import.meta.env.VITE_NINA_SERVER ?? '')
  const user = ref(localStorage.getItem('simone:user') ?? import.meta.env.VITE_NINA_USER ?? '')
  const password = ref(localStorage.getItem('simone:password') ?? import.meta.env.VITE_NINA_PASS ?? '')
  const connected = ref(false)

  const isConfigured = computed(() => user.value && password.value)

  const api = computed(() =>
    createSubsonicApi({
      server: server.value,
      user: user.value,
      password: password.value,
    })
  )

  function save(s: string, u: string, p: string) {
    server.value = s
    user.value = u
    password.value = p
    localStorage.setItem('simone:server', s)
    localStorage.setItem('simone:user', u)
    localStorage.setItem('simone:password', p)
  }

  async function testConnection(): Promise<boolean> {
    try {
      await api.value.ping()
      connected.value = true
      return true
    } catch {
      connected.value = false
      return false
    }
  }

  function disconnect() {
    server.value = ''
    user.value = ''
    password.value = ''
    connected.value = false
    localStorage.removeItem('simone:server')
    localStorage.removeItem('simone:user')
    localStorage.removeItem('simone:password')
  }

  return { server, user, password, connected, isConfigured, api, save, testConnection, disconnect }
})
