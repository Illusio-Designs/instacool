<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="element element-1"></div>
          <div class="element element-2"></div>
          <div class="element element-3"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-text" :class="{ animate: textAnimated }">
          <div class="hero-badge">
            <span>🏆 #1 Refrigeration Solutions in Gujarat</span>
          </div>
          <h1 class="hero-title">
            {{ currentText.title }}
            <span class="gradient-text">{{ currentText.highlight }}</span> 
            {{ currentText.subtitle }}
          </h1>
          <p class="hero-subtitle">
            {{ currentText.description }}
          </p>
          <div class="hero-buttons">
            <router-link to="/products" class="btn-primary">
              <span>Explore Products</span>
              <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
              </svg>
            </router-link>
            <router-link to="/contact" class="btn-secondary">
              <span>Get Free Quote</span>
            </router-link>
          </div>
        </div>
        
        <div class="hero-visual">
          <div class="image-slider">
            <div class="slider-container">
              <div 
                class="slide-image" 
                v-for="(slide, index) in slides" 
                :key="index"
                :class="{ active: currentSlide === index }"
              >
                <img :src="slide.image" :alt="slide.title" />
              </div>
            </div>
            
            <div class="slider-navigation">
              <button 
                v-for="(slide, index) in slides" 
                :key="index"
                @click="changeSlide(index)"
                :class="{ active: currentSlide === index }"
                class="nav-dot"
              >
                <span class="dot-inner"></span>
              </button>
            </div>
            
            <div class="slider-progress">
              <div class="progress-bar" :style="{ width: progressWidth + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="features-container">
        <div class="section-header fade-slide-up">
          <div class="section-badge animate-child">Why Choose Us</div>
          <h2 class="section-title animate-child">Excellence in Every Detail</h2>
          <p class="section-subtitle animate-child">
            We deliver world-class refrigeration solutions with unmatched quality and service
          </p>
        </div>
        
        <div class="features-grid">
          <div class="feature-card card-micro stagger-1" v-for="(feature, index) in features" :key="index">
            <div class="feature-number">{{ String(index + 1).padStart(2, '0') }}</div>
            <div class="feature-icon icon-micro">
              <component :is="feature.icon" />
            </div>
            <h3 class="animate-child">{{ feature.title }}</h3>
            <p class="animate-child">{{ feature.description }}</p>
            <div class="feature-arrow bounce-micro">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Section -->
    <section class="products-section">
      <div class="products-container">
        <div class="section-header scale-in">
          <h2 class="section-title animate-child">Our Products</h2>
          <p class="section-subtitle animate-child">Premium refrigeration equipment for every business need</p>
          <router-link to="/products" class="view-all-btn btn-micro animate-child">
            <span>View All</span>
            <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
            </svg>
          </router-link>
        </div>
        
        <div class="products-grid">
          <div class="product-card card-micro stagger-2" v-for="(product, index) in displayProducts" :key="product.id" @click="viewProduct(product.id)">
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
            </div>
            <div class="product-info">
              <h3 class="text-micro">{{ product.name }}</h3>
              <div class="view-icon pulse-micro">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about-section">
      <div class="about-container">
        <div class="section-header fade-slide-left">
          <div class="section-badge animate-child">About INSTA COOLING</div>
          <h2 class="section-title animate-child">15+ Years of Refrigeration Excellence</h2>
          <p class="section-subtitle animate-child">
            Leading Gujarat's refrigeration industry with innovative solutions and unmatched service quality
          </p>
        </div>
        
        <div class="about-content">
          <div class="about-stats">
            <div class="stat-card card-micro stagger-1" v-for="(stat, index) in aboutStats" :key="index">
              <div class="stat-icon icon-micro">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="stat.iconPath"></path>
                </svg>
              </div>
              <div class="stat-number pulse-micro">{{ stat.number }}</div>
              <div class="stat-label animate-child">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-container">
        <div class="cta-content rotate-in">
          <h2 class="animate-child">Ready to Get Started?</h2>
          <p class="animate-child">Contact us today for a free consultation and quote for your refrigeration needs</p>
          <div class="cta-actions">
            <router-link to="/contact" class="cta-btn primary btn-micro animate-child">
              <span>Get Free Quote</span>
              <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </router-link>
            <router-link to="/products" class="cta-btn secondary btn-micro animate-child">
              <span>View Products</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { CubeIcon, WrenchScrewdriverIcon, BoltIcon, ShieldCheckIcon } from '@heroicons/vue/24/outline'
import { useScrollAnimations } from '../composables/useScrollAnimations'
import { usePageLoader } from '../composables/usePageLoader'

const router = useRouter()
const currentSlide = ref(0)
const currentTextIndex = ref(0)
const progressWidth = ref(0)
const textAnimated = ref(false)
const { showLoader } = usePageLoader()

// Initialize scroll animations
useScrollAnimations()

// Product images from your actual products
const slides = ref([
  {
    image: '/Deep-Freezer.png',
    title: 'Deep Freezers',
    category: 'Storage Solutions',
    description: 'Industrial grade deep freezing solutions for commercial applications with superior insulation',
    features: ['Energy Efficient', 'Digital Control', 'Heavy Duty']
  },
  {
    image: '/display-case.png',
    title: 'Display Chillers',
    category: 'Retail Display',
    description: 'Perfect for retail environments with attractive display and optimal visibility',
    features: ['LED Lighting', 'Tempered Glass', 'Low Noise']
  }
])

const textContent = ref([
  {
    title: 'Transform Your Business with',
    highlight: 'Deep Freezers',
    subtitle: 'Solutions',
    description: 'Industrial grade deep freezing solutions designed for commercial and industrial applications. Built to last with superior insulation and energy efficiency for optimal food preservation.'
  },
  {
    title: 'Premium',
    highlight: 'Display Chillers',
    subtitle: 'for Retail Excellence',
    description: 'Perfect for retail environments with attractive product display and optimal visibility. Energy efficient design with LED lighting and tempered glass for maximum product appeal.'
  }
])

const currentText = ref(textContent.value[0])

// Actual products with real images - Show only 3 on home page
const products = ref([
  {
    id: 1,
    name: 'Heat Exchangers',
    image: '/Deep-Freezer.png',
    shortDescription: 'Efficient heat transfer solutions for industrial applications',
    price: 'Starting from ₹35,000'
  },
  {
    id: 2,
    name: 'Water Coolers',
    image: '/display-case.png',
    shortDescription: 'High-performance water cooling systems',
    price: 'Starting from ₹25,000'
  },
  {
    id: 3,
    name: 'Condensing Coils',
    image: '/Deep-Freezer.png',
    shortDescription: 'Premium quality condensing coils for optimal cooling',
    price: 'Starting from ₹20,000'
  },
  {
    id: 4,
    name: 'Ice Cream Candy Plant',
    image: '/display-case.png',
    shortDescription: 'Complete ice cream production solutions',
    price: 'Starting from ₹2,50,000'
  },
  {
    id: 5,
    name: 'Chiller Freezer',
    image: '/Deep-Freezer.png',
    shortDescription: 'Industrial-grade chiller freezer systems',
    price: 'Starting from ₹45,000'
  },
  {
    id: 6,
    name: 'SS Storage Tank',
    image: '/display-case.png',
    shortDescription: 'Stainless steel storage tanks for various applications',
    price: 'Starting from ₹40,000'
  },
  {
    id: 7,
    name: 'Air Handling Units',
    image: '/Deep-Freezer.png',
    shortDescription: 'Complete air handling solutions',
    price: 'Starting from ₹55,000'
  },
  {
    id: 8,
    name: 'Water Chiller',
    image: '/display-case.png',
    shortDescription: 'Reliable water chilling systems',
    price: 'Starting from ₹50,000'
  },
  {
    id: 9,
    name: 'Air Cooled Chillers',
    image: '/Deep-Freezer.png',
    shortDescription: 'Efficient air-cooled chiller systems',
    price: 'Starting from ₹60,000'
  },
  {
    id: 10,
    name: 'Water Cooled Chillers',
    image: '/display-case.png',
    shortDescription: 'High-capacity water-cooled chillers',
    price: 'Starting from ₹65,000'
  },
  {
    id: 11,
    name: 'Cold Storage Rooms',
    image: '/Deep-Freezer.png',
    shortDescription: 'Custom cold storage solutions for businesses',
    price: 'Starting from ₹1,50,000'
  },
  {
    id: 12,
    name: 'Cooling Tower',
    image: '/display-case.png',
    shortDescription: 'Industrial cooling tower systems',
    price: 'Starting from ₹75,000'
  },
  {
    id: 13,
    name: 'Refrigerated Vans',
    image: '/Deep-Freezer.png',
    shortDescription: 'Mobile refrigeration solutions',
    price: 'Starting from ₹3,50,000'
  },
  {
    id: 14,
    name: 'Cold Storage System',
    image: '/display-case.png',
    shortDescription: 'Complete cold storage system solutions',
    price: 'Starting from ₹2,00,000'
  },
  {
    id: 15,
    name: 'Chillers',
    image: '/Deep-Freezer.png',
    shortDescription: 'Versatile chiller systems for all needs',
    price: 'Starting from ₹45,000'
  }
])

// Products to display - show 3 on desktop, 2 on mobile/tablet (≤768px)
const displayProducts = computed(() => {
  if (window.innerWidth <= 768) {
    return products.value.slice(0, 2)
  }
  return products.value.slice(0, 3)
})

const features = ref([
  {
    icon: CubeIcon,
    title: 'Premium Quality',
    description: 'Industrial-grade equipment built with superior materials and advanced technology for maximum durability'
  },
  {
    icon: WrenchScrewdriverIcon,
    title: 'Expert Installation',
    description: 'Professional installation and maintenance by certified technicians with years of experience'
  },
  {
    icon: BoltIcon,
    title: 'Energy Efficient',
    description: 'Advanced cooling technology that reduces energy consumption by up to 40% compared to traditional systems'
  },
  {
    icon: ShieldCheckIcon,
    title: 'Warranty & Support',
    description: 'Comprehensive warranty coverage with 24/7 customer support and emergency service availability'
  }
])

const aboutStats = ref([
  {
    number: '500+',
    label: 'Happy Clients',
    iconPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
  },
  {
    number: '15+',
    label: 'Years Experience',
    iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    number: '24/7',
    label: 'Support Available',
    iconPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    number: '100%',
    label: 'Quality Assured',
    iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
  }
])

let slideInterval
let progressInterval

onMounted(() => {
  // Show loader for 2.5 seconds
  showLoader(2500)
  
  // Initialize after loader is hidden
  setTimeout(() => {
    // Debug: Check if slides are loaded
    console.log('Slides loaded:', slides.value)
    console.log('Current slide:', currentSlide.value)
    
    // Ensure first slide is active
    currentSlide.value = 0
    currentText.value = textContent.value[0]
    
    // Trigger text animations after component mounts
    setTimeout(() => {
      textAnimated.value = true
    }, 100)
    
    startSlideShow()
  }, 2600)
})

onUnmounted(() => {
  if (slideInterval) clearInterval(slideInterval)
  if (progressInterval) clearInterval(progressInterval)
})

const startSlideShow = () => {
  progressWidth.value = 0
  
  // Progress bar animation
  progressInterval = setInterval(() => {
    progressWidth.value += 2.5 // 100% / 40 intervals = 2.5% per 100ms
    if (progressWidth.value >= 100) {
      progressWidth.value = 0
    }
  }, 100)
  
  // Auto-slide every 4 seconds
  slideInterval = setInterval(() => {
    const nextIndex = (currentSlide.value + 1) % slides.value.length
    changeSlide(nextIndex)
  }, 4000)
}

// Function to manually change slide and text together
const changeSlide = (index) => {
  currentSlide.value = index
  currentTextIndex.value = index
  currentText.value = textContent.value[index]
  progressWidth.value = 0 // Reset progress when manually changing slides
  
  // Retrigger text animations
  textAnimated.value = false
  setTimeout(() => {
    textAnimated.value = true
  }, 50)
}

const viewProduct = (productId) => {
  router.push(`/products/${productId}`)
}
</script>

<style scoped>
/* Prevent horizontal overflow globally */
* {
  max-width: 100%;
  box-sizing: border-box;
}

.home {
  overflow-x: hidden;
  max-width: 100vw;
}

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

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Hero Section */
.hero {
  display: flex;
  align-items: center;
  position: relative;
  background: linear-gradient(135deg, #1d6ea6 0%, #2a6389 100%);
  color: white;
  overflow: hidden;
  padding: 2% 5%;
  max-width: 100vw;
  box-sizing: border-box;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.element {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.element-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.element-3 {
  width: 60px;
  height: 60px;
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

.hero-content {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 4rem;
  align-items: center;
  width: 100%;
  max-width: 100%;
  position: relative;
  z-index: 2;
  box-sizing: border-box;
}

.hero-text {
  opacity: 0;
  transform: translateX(-50px);
  transition: all 1s ease;
}

.hero-text.animate {
  opacity: 1;
  transform: translateX(0);
}

.hero-badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  opacity: 0;
  transform: translateY(30px) scale(0.8);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-text.animate .hero-badge {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: 0.3s;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  line-height: 1.2;
  margin-bottom: 1rem;
  opacity: 0;
  transform: translateY(50px) rotateX(20deg);
  transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-text.animate .hero-title {
  opacity: 1;
  transform: translateY(0) rotateX(0deg);
  transition-delay: 0.5s;
}

.gradient-text {
  background: linear-gradient(45deg, #d77838, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
  animation: glow 2s ease-in-out infinite alternate;
}

@keyframes glow {
  from {
    filter: drop-shadow(0 0 5px rgba(215, 120, 56, 0.5));
  }
  to {
    filter: drop-shadow(0 0 15px rgba(215, 120, 56, 0.8));
  }
}

.hero-subtitle {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
  margin-bottom: 2rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-text.animate .hero-subtitle {
  opacity: 1;
  transform: translateY(0);
  transition-delay: 0.7s;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  opacity: 0;
  transform: translateY(40px) scale(0.9);
  transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-text.animate .hero-buttons {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: 0.9s;
}

.btn-primary {
  background: #d77838;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.3s ease;
  box-shadow: 0 3px 8px rgba(215, 120, 56, 0.3);
  font-size: 0.85rem;
}

.btn-primary:hover {
  background: #b77a4f;
  transform: translateY(-2px);
  box-shadow: 0 5px 12px rgba(215, 120, 56, 0.4);
}

.btn-icon {
  width: 1rem;
  height: 1rem;
  transition: transform 0.3s ease;
}

.btn-primary:hover .btn-icon {
  transform: translateX(3px);
}

.btn-secondary {
  background: transparent;
  color: white;
  padding: 0.5rem 1rem;
  border: 2px solid white;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  font-size: 0.85rem;
}

.btn-secondary:hover {
  background: white;
  color: #1d6ea6;
  transform: translateY(-2px);
}

.hero-visual {
  display: flex;
  justify-content: center;
  animation: slideInUp 0.8s ease-out 1s both;
}

.image-slider {
  position: relative;
  width: 100%;
  height: 600px;
  border-radius: 30px;
  overflow: hidden;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.slider-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(100px) scale(0.95);
}

.slide.active {
  opacity: 1;
  transform: translateX(0) scale(1);
}

.slide-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(29, 110, 166, 0.05) 0%, rgba(215, 120, 56, 0.05) 100%);
}

.slide-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 100%;
  align-items: center;
  padding: 3rem;
  gap: 3rem;
}

.product-showcase {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-frame {
  position: relative;
  width: 320px;
  height: 320px;
  border-radius: 20px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  border: 2px solid rgba(29, 110, 166, 0.1);
  overflow: hidden;
  opacity: 0;
  transform: translateX(50px) scale(0.8);
  transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide.active .product-frame {
  opacity: 1;
  transform: translateX(0) scale(1);
  transition-delay: 0.3s;
}

.product-frame img {
  width: 90%;
  height: 90%;
  object-fit: contain;
  transition: transform 0.6s ease;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1));
}

.slide.active .product-frame img {
  transform: scale(1.02);
}

.frame-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: conic-gradient(from 0deg, transparent, rgba(29, 110, 166, 0.3), transparent, rgba(215, 120, 56, 0.3), transparent);
  animation: rotate 8s linear infinite;
  opacity: 0;
  transition: opacity 0.6s ease;
}

.slide.active .frame-glow {
  opacity: 1;
}

.floating-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: linear-gradient(45deg, #1d6ea6, #d77838);
  border-radius: 50%;
  opacity: 0;
  transform: scale(0);
  transition: all 0.6s ease;
}

.slide.active .particle {
  opacity: 0.6;
  transform: scale(1);
}

.particle-1 {
  top: 20%;
  left: 15%;
  animation: float 3s ease-in-out infinite;
}

.slide.active .particle-1 {
  transition-delay: 0.5s;
}

.particle-2 {
  top: 70%;
  right: 20%;
  animation: float 3s ease-in-out infinite 1s;
}

.slide.active .particle-2 {
  transition-delay: 0.7s;
}

.particle-3 {
  bottom: 30%;
  left: 25%;
  animation: float 3s ease-in-out infinite 2s;
}

.slide.active .particle-3 {
  transition-delay: 0.9s;
}

.particle-4 {
  top: 40%;
  right: 10%;
  animation: float 3s ease-in-out infinite 0.5s;
}

.slide.active .particle-4 {
  transition-delay: 1.1s;
}

.slide-content {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  padding: 3rem;
}

.product-showcase {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.slider-navigation {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
  z-index: 10;
}

.nav-dot {
  background: rgba(255, 255, 255, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  width: 16px;
  height: 16px;
  cursor: pointer;
  transition: all 0.4s ease;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.nav-dot:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: scale(1.2);
}

.nav-dot.active {
  background: rgba(29, 110, 166, 0.9);
  border-color: #1d6ea6;
  transform: scale(1.3);
}

.dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;
}

.nav-dot.active .dot-inner {
  background: white;
}

.slider-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
}

.progress-bar {
  height: 100%;
  background: linear-gradient(135deg, #1d6ea6, #d77838);
  transition: width 0.1s linear;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes float {
  0%, 100% { 
    transform: translateY(0px) scale(1);
    opacity: 0.6;
  }
  50% { 
    transform: translateY(-15px) scale(1.1);
    opacity: 1;
  }
}

.hero-visual {
  display: flex;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 1s both;
}

.image-slider {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.slider-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.slide-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: all 1.2s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateX(100%);
}

/* Show first slide by default before JavaScript loads */
.slide-image:first-child {
  opacity: 1;
  transform: translateX(0);
}

.slide-image.active {
  opacity: 1;
  transform: translateX(0);
}

.slide-image:not(.active) {
  opacity: 0;
  transform: translateX(-100%);
}

.slide-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 3rem;
  transition: all 0.8s ease;
  filter: drop-shadow(0 15px 35px rgba(0, 0, 0, 0.2));
}

.slide-image.active img {
  transform: scale(1.05);
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
}

.slide-image::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at center, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.8s ease;
}

.slide-image.active::before {
  opacity: 1;
}

.slider-navigation {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
  z-index: 10;
}

.nav-dot {
  background: rgba(255, 255, 255, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  width: 16px;
  height: 16px;
  cursor: pointer;
  transition: all 0.4s ease;
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.nav-dot:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: scale(1.2);
}

.nav-dot.active {
  background: rgba(215, 120, 56, 0.9);
  border-color: #d77838;
  transform: scale(1.3);
  box-shadow: 0 0 20px rgba(215, 120, 56, 0.5);
}

.dot-inner {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;
}

.nav-dot.active .dot-inner {
  background: white;
}

.slider-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 0 0 20px 20px;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(135deg, #d77838, #f59e0b);
  transition: width 0.1s linear;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 0 10px rgba(215, 120, 56, 0.5);
}

/* Features Section */
.features {
  padding: 6rem 5%;
  background: #f8fafc;
}

.features-container {
  max-width: 1400px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-badge {
  display: inline-block;
  background: rgba(29, 110, 166, 0.1);
  color: #1d6ea6;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.1rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 100%;
  box-sizing: border-box;
}

.feature-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid #f1f5f9;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(29, 110, 166, 0.1);
}

.feature-number {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  font-size: 2.5rem;
  font-weight: 700;
  color: rgba(29, 110, 166, 0.1);
}

.feature-icon {
  width: 3rem;
  height: 3rem;
  color: #1d6ea6;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
  color: #d77838;
  transform: scale(1.1);
}

.feature-card h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
}

.feature-card p {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 0.95rem;
}

.feature-arrow {
  width: 1.5rem;
  height: 1.5rem;
  color: #d77838;
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
  margin: 0 auto;
}

.feature-card:hover .feature-arrow {
  opacity: 1;
  transform: translateX(0);
}

/* Products Section */
.products-section {
  padding: 6rem 5%;
  background: white;
}

.products-container {
  max-width: 1400px;
  margin: 0 auto;
}

.products-section .section-header {
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.products-section .section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0;
}

.products-section .section-subtitle {
  font-size: 1.1rem;
  color: #64748b;
  margin-bottom: 0;
  max-width: 600px;
}

.view-all-btn {
  background: linear-gradient(135deg, #1d6ea6 0%, #2a6389 100%);
  color: white;
  padding: 0.7rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.3s ease;
  box-shadow: 0 3px 8px rgba(29, 110, 166, 0.3);
  margin-top: 0.5rem;
}

.view-all-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 12px rgba(29, 110, 166, 0.4);
}

.view-all-btn .btn-icon {
  width: 0.9rem;
  height: 0.9rem;
  transition: transform 0.3s ease;
}

.view-all-btn:hover .btn-icon {
  transform: translateX(3px);
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 100%;
  box-sizing: border-box;
}

.product-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
  transition: all 0.4s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(29, 110, 166, 0.15);
}

.product-image {
  height: 280px;
  overflow: hidden;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.4s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-info {
  padding: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #e2e8f0;
}

.product-info h3 {
  font-size: 1.4rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  transition: color 0.3s ease;
}

.product-card:hover .product-info h3 {
  color: #1d6ea6;
}

.view-icon {
  width: 2.5rem;
  height: 2.5rem;
  background: linear-gradient(135deg, #1d6ea6, #d77838);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.view-icon svg {
  width: 1.2rem;
  height: 1.2rem;
}

.product-card:hover .view-icon {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(29, 110, 166, 0.3);
}

/* About Section */
.about-section {
  padding: 6rem 5%;
  background: #f8fafc;
}

.about-container {
  max-width: 1400px;
  margin: 0 auto;
}

.about-content {
  display: flex;
  flex-direction: column;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: all 0.4s ease;
  position: relative;
  overflow: hidden;
}

.stat-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(29, 110, 166, 0.1);
}

.stat-icon {
  width: 3rem;
  height: 3rem;
  color: #1d6ea6;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
}

.stat-card:hover .stat-icon {
  color: #d77838;
  transform: scale(1.1);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
}

.stat-card:hover .stat-number {
  color: #1d6ea6;
}

.stat-label {
  color: #64748b;
  font-size: 0.95rem;
  font-weight: 500;
}

/* CTA Section */
.cta-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.cta-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 3rem;
}

.cta-content {
  background: white;
  border-radius: 24px;
  padding: 4rem 3rem;
  text-align: center;
  border: 1px solid #e2e8f0;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
}

.cta-content h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
}

.cta-content p {
  font-size: 1.2rem;
  color: #64748b;
  margin-bottom: 2.5rem;
}

.cta-actions {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.cta-btn {
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: all 0.3s ease;
}

.cta-btn.primary {
  background: linear-gradient(135deg, #1d6ea6 0%, #2a6389 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(29, 110, 166, 0.3);
}

.cta-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(29, 110, 166, 0.4);
}

.cta-btn.secondary {
  background: transparent;
  color: #1d6ea6;
  border: 2px solid #1d6ea6;
}

.cta-btn.secondary:hover {
  background: #1d6ea6;
  color: white;
  transform: translateY(-2px);
}

/* Animations */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive */
@media (max-width: 1024px) {
  .hero {
    padding: 4rem 2.5%;
  }
  
  .hero-content {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
  
  .hero-title {
    font-size: 2.4rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .btn-primary,
  .btn-secondary {
    padding: 0.6rem 1.3rem;
    font-size: 0.9rem;
  }
  
  .image-slider {
    height: 500px;
  }
  
  .features,
  .products-section,
  .about-section {
    padding: 5rem 2.5%;
  }
  
  .section-title {
    font-size: 2.2rem;
  }
  
  .features-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
  
  .products-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
  
  .about-stats {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
}

@media (max-width: 768px) {
  .hero {
    padding: 4rem 2.5%;
  }
  
  .hero-content {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }
  
  .hero-title {
    font-size: 2.2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .hero-buttons {
    flex-direction: row;
    align-items: center;
    gap: 0.8rem;
    justify-content: flex-start;
  }
  
  .btn-primary,
  .btn-secondary {
    width: auto;
    min-width: 200px;
  }
  
  .image-slider {
    height: 400px;
  }
  
  .slide-image img {
    padding: 1.5rem;
  }
  
  .slider-navigation {
    gap: 0.8rem;
    bottom: 1.5rem;
  }
  
  .nav-dot {
    width: 12px;
    height: 12px;
  }
  
  .dot-inner {
    width: 4px;
    height: 4px;
  }
  
  .features,
  .products-section,
  .about-section {
    padding: 4rem 2.5%;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .section-subtitle {
    font-size: 1rem;
  }
  
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .feature-card {
    padding: 2rem 1.5rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .product-image {
    height: 220px;
    padding: 1.5rem;
  }
  
  .product-info {
    padding: 1.5rem;
  }
  
  .product-info h3 {
    font-size: 1.2rem;
  }
  
  .view-icon {
    width: 2rem;
    height: 2rem;
  }
  
  .view-icon svg {
    width: 1rem;
    height: 1rem;
  }
  
  .about-stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .stat-card {
    padding: 2rem 1.5rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
  
  .stat-icon {
    width: 2.5rem;
    height: 2.5rem;
  }
  
  .cta-section {
    padding: 3rem 0;
  }
  
  .cta-container {
    padding: 0 1.5rem;
  }
  
  .cta-content {
    padding: 3rem 2rem;
  }
  
  .cta-content h2 {
    font-size: 2rem;
  }
  
  .cta-content p {
    font-size: 1.1rem;
  }
  
  .cta-actions {
    flex-direction: row;
    gap: 1rem;
    justify-content: center;
  }
  
  .cta-btn {
    flex: 1;
    max-width: 200px;
    justify-content: center;
  }
}

@media (max-width: 426px) {
  .hero {
    padding: 3rem 1rem;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    max-width: 100%;
  }
  
  .hero-visual {
    display: none;
  }
  
  .hero-title {
    font-size: 1.6rem;
    word-wrap: break-word;
    hyphens: auto;
  }
  
  .hero-subtitle {
    font-size: 0.9rem;
  }
  
  .hero-buttons {
    flex-direction: row;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
  }
  
  .btn-primary,
  .btn-secondary {
    padding: 0.4rem 0.8rem;
    font-size: 0.75rem;
    min-width: 100px;
    flex: 1;
    max-width: calc(50% - 0.3rem);
  }
  
  .btn-icon {
    width: 0.9rem;
    height: 0.9rem;
  }
  
  .image-slider {
    height: 250px;
  }
  
  .features,
  .products-section,
  .about-section {
    padding: 2.5rem 1rem;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .section-title {
    font-size: 1.6rem;
    word-wrap: break-word;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
    max-width: 100%;
  }
  
  .feature-card,
  .stat-card {
    padding: 1.2rem 0.8rem;
    max-width: 100%;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    max-width: 100%;
  }
  
  .product-image {
    height: 160px;
    padding: 0.8rem;
  }
  
  .product-info {
    padding: 0.8rem;
  }
  
  .product-info h3 {
    font-size: 1rem;
    word-wrap: break-word;
  }
  
  .view-icon {
    width: 1.8rem;
    height: 1.8rem;
  }
  
  .view-icon svg {
    width: 0.9rem;
    height: 0.9rem;
  }
  
  .about-stats {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    max-width: 100%;
  }
  
  .cta-content {
    padding: 2rem 1rem;
    max-width: 100%;
  }
  
  .cta-content h2 {
    font-size: 1.6rem;
    word-wrap: break-word;
  }
  
  .cta-content p {
    font-size: 0.95rem;
  }
  
  .cta-actions {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
  
  .cta-btn {
    width: 100%;
    max-width: 250px;
    justify-content: center;
  }
}

@media (max-width: 320px) {
  .hero {
    padding: 2.5rem 0.8rem;
  }
  
  .hero-title {
    font-size: 1.4rem;
  }
  
  .hero-subtitle {
    font-size: 0.85rem;
  }
  
  .image-slider {
    height: 220px;
  }
  
  .features,
  .products-section,
  .about-section {
    padding: 2rem 0.8rem;
  }
  
  .section-title {
    font-size: 1.4rem;
  }
  
  .products-grid {
    gap: 0.8rem;
  }
  
  .product-image {
    height: 140px;
    padding: 0.6rem;
  }
  
  .product-info {
    padding: 0.6rem;
  }
  
  .product-info h3 {
    font-size: 0.9rem;
  }
  
  .cta-content {
    padding: 1.5rem 0.8rem;
  }
  
  .cta-content h2 {
    font-size: 1.4rem;
  }
}
</style>