<template>
  <div v-if="isLoading" class="page-loader">
    <div class="loader-container">
      <div class="logo-loader">
        <img src="/instacool logo.png" alt="INSTA COOLING" class="loader-logo" />
        <div class="loader-ring"></div>
      </div>
      <div class="loader-text">
        <p>Loading Excellence...</p>
      </div>
      <div class="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { usePageLoader } from '../composables/usePageLoader'

const { isLoading } = usePageLoader()
</script>

<style scoped>
@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes bounce {
  0%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
}

@keyframes fadeInScale {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Page Loader */
.page-loader {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeOut 0.5s ease-out 2s forwards;
}

@keyframes fadeOut {
  to {
    opacity: 0;
    visibility: hidden;
  }
}

.loader-container {
  text-align: center;
  color: #1e293b;
}

.logo-loader {
  position: relative;
  display: inline-block;
  margin-bottom: 2rem;
  animation: fadeInScale 0.8s ease-out;
}

.loader-logo {
  width: 160px;
  height: 160px;
  object-fit: contain;
  border-radius: 50%;
  background: rgba(29, 110, 166, 0.05);
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(29, 110, 166, 0.1);
  animation: pulse 2s ease-in-out infinite;
}

.loader-ring {
  position: absolute;
  top: -10px;
  left: -10px;
  width: calc(100% + 20px);
  height: calc(100% + 20px);
  border: 3px solid transparent;
  border-top: 3px solid #1d6ea6;
  border-right: 3px solid #d77838;
  border-radius: 50%;
  animation: spin 1.5s linear infinite;
}

.loader-text {
  margin-bottom: 2rem;
  animation: slideUp 0.8s ease-out 0.3s both;
}

.loader-text h3 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #1d6ea6;
  letter-spacing: 2px;
}

.loader-text p {
  font-size: 1rem;
  color: #64748b;
  margin: 0;
}

.loading-dots {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  animation: slideUp 0.8s ease-out 0.6s both;
}

.loading-dots span {
  width: 8px;
  height: 8px;
  background: #d77838;
  border-radius: 50%;
  animation: bounce 1.4s ease-in-out infinite;
}

.loading-dots span:nth-child(1) {
  animation-delay: 0s;
}

.loading-dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.loading-dots span:nth-child(3) {
  animation-delay: 0.4s;
}
</style>