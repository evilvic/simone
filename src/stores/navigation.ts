import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface MenuItem {
  label: string
  route?: string
  action?: () => void
}

export const useNavigationStore = defineStore('navigation', () => {
  const selectedIndex = ref(0)
  const menuStack = ref<string[]>([])

  const currentView = computed(() =>
    menuStack.value.length > 0
      ? menuStack.value[menuStack.value.length - 1]
      : 'menu'
  )

  function select(index: number) {
    selectedIndex.value = index
  }

  function scrollUp(maxIndex: number) {
    if (selectedIndex.value > 0) {
      selectedIndex.value--
    } else {
      selectedIndex.value = maxIndex
    }
  }

  function scrollDown(maxIndex: number) {
    if (selectedIndex.value < maxIndex) {
      selectedIndex.value++
    } else {
      selectedIndex.value = 0
    }
  }

  function pushView(view: string) {
    menuStack.value.push(view)
    selectedIndex.value = 0
  }

  function popView() {
    if (menuStack.value.length > 0) {
      menuStack.value.pop()
      selectedIndex.value = 0
    }
  }

  function resetSelection() {
    selectedIndex.value = 0
  }

  return { selectedIndex, menuStack, currentView, select, scrollUp, scrollDown, pushView, popView, resetSelection }
})
