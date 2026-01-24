<template>
  <header class="header">
    <div class="header-container">
      <router-link to="/" class="logo">
        <img src="/instacool logo.png" alt="Instacool Logo" class="logo-img" />
      </router-link>
      
      <!-- Desktop Navigation -->
      <nav class="nav desktop-nav">
        <router-link to="/" class="nav-link">Home</router-link>
        <router-link 
          to="/products" 
          class="nav-link"
          :class="{ 'active': isProductsActive }"
        >
          Products
        </router-link>
        <router-link to="/about" class="nav-link">About</router-link>
        <router-link to="/contact" class="nav-link">Contact</router-link>
      </nav>
      
      <!-- Mobile Burger Menu -->
      <button class="burger-menu" @click="toggleMobileMenu" :class="{ active: isMobileMenuOpen }">
        <span></span>
        <span></span>
        <span></span>
      </button>
      
      <!-- Mobile Navigation -->
      <nav class="mobile-nav" :class="{ active: isMobileMenuOpen }">
        <router-link to="/" class="nav-link" @click="closeMobileMenu">Home</router-link>
        <router-link 
          to="/products" 
          class="nav-link"
          :class="{ 'active': isProductsActive }"
          @click="closeMobileMenu"
        >
          Products
        </router-link>
        <router-link to="/about" class="nav-link" @click="closeMobileMenu">About</router-link>
        <router-link to="/contact" class="nav-link" @click="closeMobileMenu">Contact</router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMobileMenuOpen = ref(false)

// Check if current route is products or product detail page
const isProductsActive = computed(() => {
  return route.path === '/products' || route.path.startsWith('/products/')
})

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<style scoped>
.header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(29, 110, 166, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.3s ease;
  width: 100%;
}

.header-container {
  padding: 0 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 80px;
}

.logo {
  display: flex;
  align-items: center;
  transition: opacity 0.3s ease;
}

.logo:hover {
  opacity: 0.8;
}

.logo-img {
  height: 60px;
  width: auto;
  object-fit: contain;
}

.nav {
  display: flex;
  gap: 2.5rem;
}

.desktop-nav {
  display: flex;
}

.mobile-nav {
  display: none;
}

.burger-menu {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 24px;
  height: 20px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: 1001;
}

.burger-menu span {
  width: 24px;
  height: 2px;
  background: #1d6ea6;
  border-radius: 2px;
  transition: all 0.3s ease;
  transform-origin: center;
}

.burger-menu.active span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.burger-menu.active span:nth-child(2) {
  opacity: 0;
}

.burger-menu.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -6px);
}

.nav-link {
  color: #1d6ea6;
  text-decoration: none;
  font-weight: 500;
  font-size: 1.2rem;
  position: relative;
  padding: 0.5rem 0;
  transition: all 0.3s ease;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2.5px;
  background: linear-gradient(90deg, #d77838, #1d6ea6);
  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.router-link-active::after,
.nav-link.active::after {
  width: 100%;
}

.nav-link:hover {
  color: #d77838;
  transform: translateY(-2px);
}

.nav-link.router-link-active,
.nav-link.active {
  color: #d77838;
  font-weight: 600;
}

@media (max-width: 768px) {
  .header-container {
    padding: 0 2.5%;
  }
  
  .nav {
    gap: 1.5rem;
  }
  
  .nav-link {
    font-size: 0.95rem;
  }
  
  .logo-img {
    height: 50px;
  }
}

@media (max-width: 426px) {
  .header-container {
    padding: 0 1rem;
    height: 70px;
    position: relative;
  }
  
  .desktop-nav {
    display: none;
  }
  
  .burger-menu {
    display: flex;
    position: relative;
    z-index: 1002;
  }
  
  .mobile-nav {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 70px;
    right: -100%;
    width: 280px;
    height: calc(100vh - 70px);
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(20px);
    border-left: 1px solid rgba(29, 110, 166, 0.1);
    padding: 2rem 1.5rem;
    gap: 1.5rem;
    transition: right 0.3s ease;
    z-index: 1001;
    box-shadow: -5px 0 20px rgba(0, 0, 0, 0.1);
  }
  
  .mobile-nav.active {
    right: 0;
  }
  
  .mobile-nav .nav-link {
    font-size: 1.1rem;
    padding: 1rem 0;
    border-bottom: 1px solid rgba(29, 110, 166, 0.1);
    transition: all 0.3s ease;
    color: #1d6ea6;
  }
  
  .mobile-nav .nav-link:hover,
  .mobile-nav .nav-link.active {
    transform: translateX(10px);
    color: #d77838;
  }
  
  .logo-img {
    height: 45px;
  }
}

@media (max-width: 320px) {
  .header-container {
    padding: 0 0.8rem;
    height: 65px;
  }
  
  .mobile-nav {
    top: 65px;
    height: calc(100vh - 65px);
    width: 260px;
    padding: 1.5rem 1rem;
  }
  
  .mobile-nav .nav-link {
    font-size: 1rem;
    padding: 0.8rem 0;
  }
  
  .logo-img {
    height: 40px;
  }
  
  .burger-menu {
    width: 22px;
    height: 18px;
  }
  
  .burger-menu span {
    width: 22px;
  }
}
</style>