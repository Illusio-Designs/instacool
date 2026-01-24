<template>
  <div class="product-detail" v-if="product">
    <!-- Product Hero Section -->
    <section class="product-hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="element element-1"></div>
          <div class="element element-2"></div>
          <div class="element element-3"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="breadcrumb">
          <router-link to="/products">Products</router-link>
          <span>/</span>
          <span>{{ product.name }}</span>
        </div>
        <div class="product-category">{{ product.category }}</div>
        <h1 class="hero-title">{{ product.name }}</h1>
        <p class="hero-subtitle">{{ product.description }}</p>
        <div class="hero-price">{{ product.price }}</div>
      </div>
    </section>

    <!-- Product Details Section -->
    <section class="product-details">
      <div class="details-container">
        <div class="product-image-section">
          <div class="main-image">
            <img :src="product.image" :alt="product.name" />
          </div>
        </div>

        <div class="product-info-section">
          <div class="info-card">
            <h3>Key Features</h3>
            <ul class="features-list">
              <li v-for="feature in product.features" :key="feature">
                <CheckCircleIcon class="feature-icon" />
                {{ feature }}
              </li>
            </ul>
          </div>

          <div class="info-card">
            <h3>Specifications</h3>
            <div class="specs-grid">
              <div class="spec-item" v-for="(value, key) in product.specifications" :key="key">
                <span class="spec-label">{{ formatSpecLabel(key) }}:</span>
                <span class="spec-value">{{ value }}</span>
              </div>
            </div>
          </div>

          <div class="info-card">
            <h3>Applications</h3>
            <div class="applications-grid">
              <div class="application-tag" v-for="app in product.applications" :key="app">
                {{ app }}
              </div>
            </div>
          </div>

          <div class="action-buttons">
            <router-link to="/contact" class="action-btn primary">
              <PhoneIcon class="btn-icon" />
              <span>Get Quote</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-container">
        <div class="cta-content">
          <h2>Ready to Purchase?</h2>
          <p>Contact our experts for personalized recommendations and competitive pricing</p>
          <div class="cta-actions">
            <router-link to="/contact" class="cta-btn primary">
              <span>Contact Sales Team</span>
              <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </router-link>
            <router-link to="/products" class="cta-btn secondary">
              <span>View All Products</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>

  <!-- Loading State -->
  <div v-else class="loading-state">
    <div class="loading-spinner"></div>
    <p>Loading product details...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CheckCircleIcon, PhoneIcon } from '@heroicons/vue/24/outline'
import { usePageLoader } from '../composables/usePageLoader'

const route = useRoute()
const router = useRouter()
const { showLoader } = usePageLoader()

const product = ref(null)

// Product data (in real app, this would come from API)
const productsData = {
  1: {
    id: 1,
    name: 'Deep Freezers',
    image: '/Deep-Freezer.png',
    category: 'Storage Solutions',
    description: 'Industrial-grade deep freezers designed for long-term storage with superior insulation and energy efficiency. Perfect for restaurants, hotels, and food processing facilities.',
    features: [
      'Temperature range: -18°C to -25°C',
      'Energy efficient compressor',
      'Digital temperature control',
      'Heavy duty construction',
      'Lockable design for security',
      'Stainless steel interior',
      'Adjustable shelving system',
      'Low maintenance design'
    ],
    specifications: {
      capacity: '200-500 Liters',
      powerConsumption: '150-300 Watts',
      dimensions: '120x60x85 cm',
      warranty: '2 Years Comprehensive',
      refrigerant: 'R134a Eco-friendly',
      defrostType: 'Manual Defrost',
      temperatureRange: '-18°C to -25°C',
      energyRating: '4 Star'
    },
    applications: ['Restaurants', 'Hotels', 'Food Processing', 'Retail Stores', 'Catering Services', 'Ice Cream Parlors'],
    price: 'Starting from ₹25,000'
  },
  2: {
    id: 2,
    name: 'Display Chillers',
    image: '/display-case.png',
    category: 'Retail Display',
    description: 'Elegant display chillers perfect for retail environments with attractive presentation and optimal product visibility. Ideal for showcasing beverages, dairy products, and fresh items.',
    features: [
      'LED lighting system',
      'Tempered glass panels',
      'Compact space-saving design',
      'Low noise operation',
      'Easy maintenance access',
      'Digital temperature display',
      'Automatic defrost system',
      'Energy efficient cooling'
    ],
    specifications: {
      capacity: '100-300 Liters',
      powerConsumption: '100-200 Watts',
      dimensions: '100x50x180 cm',
      warranty: '2 Years Comprehensive',
      refrigerant: 'R134a Eco-friendly',
      defrostType: 'Automatic Defrost',
      temperatureRange: '2°C to 8°C',
      energyRating: '5 Star'
    },
    applications: ['Supermarkets', 'Convenience Stores', 'Cafes', 'Bakeries', 'Juice Bars', 'Pharmacies'],
    price: 'Starting from ₹35,000'
  },
  3: {
    id: 3,
    name: 'Cold Storage Rooms',
    image: '/Deep-Freezer.png',
    category: 'Commercial Storage',
    description: 'Custom-built cold storage solutions designed for warehouses and large-scale operations. Perfect for bulk storage with precise temperature control and energy efficiency.',
    features: [
      'Custom dimensions available',
      'Modular panel construction',
      'Advanced insulation technology',
      'Remote monitoring system',
      'Heavy-duty flooring',
      'Multiple access doors',
      'Emergency backup systems',
      'Professional installation'
    ],
    specifications: {
      capacity: '1000-10000 Cubic Feet',
      powerConsumption: '500-2000 Watts',
      dimensions: 'Custom Built',
      warranty: '3 Years Comprehensive',
      refrigerant: 'R404A Industrial Grade',
      defrostType: 'Hot Gas Defrost',
      temperatureRange: '-25°C to +5°C',
      energyRating: '4 Star'
    },
    applications: ['Warehouses', 'Food Processing Plants', 'Distribution Centers', 'Cold Chain Logistics', 'Pharmaceutical Storage', 'Meat Processing'],
    price: 'Starting from ₹1,50,000'
  }
}

const formatSpecLabel = (key) => {
  return key.replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .replace(/([a-z])([A-Z])/g, '$1 $2')
}

onMounted(() => {
  // Show loader
  showLoader(1500)
  
  setTimeout(() => {
    const productId = parseInt(route.params.id)
    product.value = productsData[productId] || null
    
    if (!product.value) {
      router.push('/products')
    }
  }, 1600)
})

// Watch for route changes to update product
import { watch } from 'vue'
watch(() => route.params.id, (newId) => {
  if (newId) {
    const productId = parseInt(newId)
    product.value = productsData[productId] || null
    
    if (!product.value) {
      router.push('/products')
    }
  }
})
</script>

<style scoped>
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

@keyframes spin {
  to { transform: rotate(360deg); }
}

.product-detail {
  background: white;
  min-height: 100vh;
}

/* Product Hero Section */
.product-hero {
  background: linear-gradient(135deg, #1d6ea6 0%, #2a6389 100%);
  color: white;
  padding: 6rem 5% 4rem;
  position: relative;
  overflow: hidden;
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
  position: relative;
  z-index: 2;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.breadcrumb {
  margin-bottom: 1rem;
  animation: fadeInUp 0.8s ease-out;
}

.breadcrumb a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.3s ease;
}

.breadcrumb a:hover {
  color: white;
}

.breadcrumb span {
  color: rgba(255, 255, 255, 0.6);
  margin: 0 0.5rem;
}

.product-category {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  display: inline-block;
  margin-bottom: 2rem;
  animation: fadeInUp 0.8s ease-out 0.1s both;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 2rem;
  line-height: 1.6;
  animation: fadeInUp 0.8s ease-out 0.3s both;
}

.hero-price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #d77838;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

/* Product Details Section */
.product-details {
  padding: 6rem 5%;
  background: white;
}

.details-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.product-image-section {
  position: sticky;
  top: 6rem;
  height: fit-content;
}

.main-image {
  background: #f8fafc;
  border-radius: 20px;
  padding: 1rem;
  border: 1px solid #e2e8f0;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.main-image:hover img {
  transform: scale(1.02);
}

.product-info-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
}

.info-card h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #e2e8f0;
}

.features-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.features-list li {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 0;
  color: #374151;
  font-size: 0.95rem;
  border-bottom: 1px solid #f1f5f9;
  transition: all 0.3s ease;
}

.features-list li:last-child {
  border-bottom: none;
}

.features-list li:hover {
  color: #1d6ea6;
  transform: translateX(5px);
}

.feature-icon {
  width: 1.2rem;
  height: 1.2rem;
  color: #1d6ea6;
  flex-shrink: 0;
}

.specs-grid {
  display: grid;
  gap: 1rem;
}

.spec-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.spec-label {
  font-weight: 600;
  color: #374151;
}

.spec-value {
  color: #1d6ea6;
  font-weight: 500;
}

.applications-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.8rem;
}

.application-tag {
  background: white;
  color: #1d6ea6;
  padding: 0.8rem 1rem;
  border-radius: 8px;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 500;
  border: 2px solid #1d6ea6;
  transition: all 0.3s ease;
}

.application-tag:hover {
  background: #1d6ea6;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(29, 110, 166, 0.3);
}

.action-buttons {
  display: flex;
}

.action-btn {
  width: 100%;
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  text-decoration: none;
  border: none;
}

.action-btn.primary {
  background: linear-gradient(135deg, #1d6ea6 0%, #2a6389 100%);
  color: white;
  box-shadow: 0 3px 8px rgba(29, 110, 166, 0.3);
}

.action-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 12px rgba(29, 110, 166, 0.4);
}

.btn-icon {
  width: 1rem;
  height: 1.2rem;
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

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  color: #64748b;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #e2e8f0;
  border-top: 4px solid #1d6ea6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

/* Responsive */
@media (max-width: 1024px) {
  .product-hero {
    padding: 5rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .details-container {
    gap: 3rem;
  }
}

@media (max-width: 768px) {
  .product-hero {
    padding: 4rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .hero-price {
    font-size: 1.3rem;
  }
  
  .product-details {
    padding: 4rem 2.5%;
  }
  
  .details-container {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }
  
  .main-image {
    height: 300px;
  }
  
  .info-card {
    padding: 1.5rem;
  }
  
  .info-card h3 {
    font-size: 1.2rem;
  }
  
  .features-list li {
    padding: 0.8rem 0;
    font-size: 0.95rem;
  }
  
  .feature-icon {
    width: 1rem;
    height: 1rem;
  }
  
  .specs-grid {
    grid-template-columns: 1fr;
  }
  
  .spec-item {
    padding: 0.8rem;
  }
  
  .spec-label {
    font-size: 0.9rem;
  }
  
  .spec-value {
    font-size: 0.9rem;
  }
  
  .applications-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .application-tag {
    padding: 0.6rem 1rem;
    font-size: 0.85rem;
  }
  
  .action-buttons {
    flex-direction: row;
    gap: 1rem;
  }
  
  .action-btn {
    flex: 1;
    justify-content: center;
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
  .product-hero {
    padding: 2.5rem 1rem 2rem;
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .hero-price {
    font-size: 1.1rem;
  }
  
  .breadcrumb {
    font-size: 0.8rem;
  }
  
  .product-details {
    padding: 2.5rem 1rem;
  }
  
  .details-container {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .product-image-section {
    position: static;
  }
  
  .main-image {
    height: 250px;
  }
  
  .info-card {
    padding: 1rem;
  }
  
  .info-card h3 {
    font-size: 1rem;
  }
  
  .features-list li {
    padding: 0.6rem 0;
    font-size: 0.85rem;
  }
  
  .feature-icon {
    width: 0.9rem;
    height: 0.9rem;
  }
  
  .spec-item {
    padding: 0.6rem;
  }
  
  .spec-label,
  .spec-value {
    font-size: 0.8rem;
  }
  
  .application-tag {
    padding: 0.4rem 0.6rem;
    font-size: 0.75rem;
  }
  
  .action-buttons {
    flex-direction: column;
    gap: 1rem;
  }
  
  .action-btn {
    width: 100%;
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
    justify-content: center;
  }
  
  .cta-content {
    padding: 2rem 1rem;
  }
  
  .cta-content h2 {
    font-size: 1.6rem;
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
  .product-hero {
    padding: 2rem 0.8rem 1.5rem;
  }
  
  .hero-title {
    font-size: 1.6rem;
  }
  
  .hero-subtitle {
    font-size: 0.9rem;
  }
  
  .hero-price {
    font-size: 1rem;
  }
  
  .breadcrumb {
    font-size: 0.75rem;
  }
  
  .product-details {
    padding: 2rem 0.8rem;
  }
  
  .main-image {
    height: 220px;
  }
  
  .info-card {
    padding: 0.8rem;
  }
  
  .info-card h3 {
    font-size: 0.95rem;
  }
  
  .features-list li {
    padding: 0.5rem 0;
    font-size: 0.8rem;
  }
  
  .spec-item {
    padding: 0.5rem;
  }
  
  .spec-label,
  .spec-value {
    font-size: 0.75rem;
  }
  
  .application-tag {
    padding: 0.3rem 0.5rem;
    font-size: 0.7rem;
  }
  
  .action-btn {
    padding: 0.6rem 1rem;
    font-size: 0.85rem;
  }
  
  .cta-content {
    padding: 1.5rem 0.8rem;
  }
  
  .cta-content h2 {
    font-size: 1.4rem;
  }
  
  .cta-content p {
    font-size: 0.9rem;
  }
}
</style>