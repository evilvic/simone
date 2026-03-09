<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useConnectionStore } from '@/stores/connection'
import { useRouter } from 'vue-router'

const connection = useConnectionStore()
const router = useRouter()

const server = ref('')
const user = ref('')
const password = ref('')
const statusMsg = ref('')
const statusClass = ref('')

onMounted(() => {
  server.value = connection.server
  user.value = connection.user
  password.value = connection.password
})

async function connect() {
  statusMsg.value = 'Connecting...'
  statusClass.value = ''
  connection.save(server.value, user.value, password.value)
  const ok = await connection.testConnection()
  if (ok) {
    statusMsg.value = 'Connected!'
    statusClass.value = 'success'
    setTimeout(() => router.replace('/'), 600)
  } else {
    statusMsg.value = 'Connection failed'
    statusClass.value = 'error'
  }
}

function disconnect() {
  connection.disconnect()
  server.value = ''
  user.value = ''
  password.value = ''
  statusMsg.value = ''
}
</script>

<template>
  <div class="settings-form">
    <label>Server URL</label>
    <input v-model="server" placeholder="http://localhost:4533" />

    <label>Username</label>
    <input v-model="user" placeholder="admin" />

    <label>Password</label>
    <input v-model="password" type="password" placeholder="admin" />

    <div class="form-actions">
      <button @click="connect">Connect</button>
      <button v-if="connection.connected" class="secondary" @click="disconnect">Disconnect</button>
    </div>

    <div v-if="statusMsg" class="status-msg" :class="statusClass">{{ statusMsg }}</div>
  </div>
</template>
