import { ref } from 'vue'

const isLoading = ref(false)

export function usePageLoader() {
  const showLoader = (duration = 2500) => {
    isLoading.value = true
    
    setTimeout(() => {
      isLoading.value = false
    }, duration)
  }

  const hideLoader = () => {
    isLoading.value = false
  }

  return {
    isLoading,
    showLoader,
    hideLoader
  }
}