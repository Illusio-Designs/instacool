<template>
  <div class="products">
    <!-- Hero Section -->
    <section class="products-hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="element element-1"></div>
          <div class="element element-2"></div>
          <div class="element element-3"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <span>❄️ Premium Quality Products</span>
        </div>
        <h1 class="hero-title">Our <span class="gradient-text">Product</span> Range</h1>
        <p class="hero-subtitle">
          Professional refrigeration solutions designed for reliability, efficiency, 
          and superior performance in commercial environments
        </p>
      </div>
    </section>
    
    <!-- Products Section -->
    <section class="products-section">
      <div class="section-header">
        <h2>Featured Products</h2>
        <p>Discover our premium refrigeration equipment designed for your business needs</p>
      </div>
      
      <div class="products-grid">
        <div class="product-card" v-for="(product, index) in products" :key="product.id" @click="viewProduct(product.id)">
          <div class="product-image">
            <img :src="product.image" :alt="product.name" />
          </div>
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <div class="view-icon">
              <ArrowRightIcon />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-container">
        <div class="cta-content">
          <h2>Need a Custom Solution?</h2>
          <p>We design and manufacture custom refrigeration systems tailored to your specific requirements</p>
          <div class="cta-actions">
            <router-link to="/contact" class="cta-btn primary">
              <span>Contact Our Experts</span>
              <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </router-link>
            <router-link to="/about" class="cta-btn secondary">
              <span>Learn More</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
import { useScrollAnimations } from '../composables/useScrollAnimations'
import { usePageLoader } from '../composables/usePageLoader'

const router = useRouter()
const { showLoader } = usePageLoader()

// Initialize scroll animations
useScrollAnimations()

// Show loader on mount
showLoader(1500)

const products = ref([
  {
    id: 1,
    name: 'Heat Exchangers',
    image: '/Deep-Freezer.png'
  },
  {
    id: 2,
    name: 'Water Coolers',
    image: '/display-case.png'
  },
  {
    id: 3,
    name: 'Condensing Coils',
    image: '/Deep-Freezer.png'
  },
  {
    id: 4,
    name: 'Ice Cream Candy Plant',
    image: '/display-case.png'
  },
  {
    id: 5,
    name: 'Chiller Freezer',
    image: '/Deep-Freezer.png'
  },
  {
    id: 6,
    name: 'SS Storage Tank',
    image: '/display-case.png'
  },
  {
    id: 7,
    name: 'Air Handling Units',
    image: '/Deep-Freezer.png'
  },
  {
    id: 8,
    name: 'Water Chiller',
    image: '/display-case.png'
  },
  {
    id: 9,
    name: 'Air Cooled Chillers',
    image: '/Deep-Freezer.png'
  },
  {
    id: 10,
    name: 'Water Cooled Chillers',
    image: '/display-case.png'
  },
  {
    id: 11,
    name: 'Cold Storage Rooms',
    image: '/Deep-Freezer.png'
  },
  {
    id: 12,
    name: 'Cooling Tower',
    image: '/display-case.png'
  },
  {
    id: 13,
    name: 'Refrigerated Vans',
    image: '/Deep-Freezer.png'
  },
  {
    id: 14,
    name: 'Cold Storage System',
    image: '/display-case.png'
  },
  {
    id: 15,
    name: 'Chillers',
    image: '/Deep-Freezer.png'
  }
])

const viewProduct = (productId) => {
  router.push(`/products/${productId}`)
}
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

.products {
  background: white;
  min-height: 100vh;
}

/* Hero Section */
.products-hero {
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
}

.hero-badge {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 2rem;
  animation: fadeInUp 0.8s ease-out;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.gradient-text {
  background: linear-gradient(45deg, #d77838, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
  margin-bottom: 3rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

/* Products Section */
.products-section {
  padding: 6rem 5%;
  background: white;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-header h2 {
  font-size: 2.2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
}

.section-header p {
  font-size: 1.1rem;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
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
  height: 300px;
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

.btn-icon {
  width: 1.2rem;
  height: 1.2rem;
  transition: transform 0.3s ease;
}

.cta-btn:hover .btn-icon {
  transform: translateX(3px);
}

/* Responsive */
@media (max-width: 1024px) {
  .products-hero {
    padding: 5rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .products-hero {
    padding: 4rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .products-section {
    padding: 4rem 2.5%;
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
  
  .section-header p {
    font-size: 1rem;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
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
  .products-hero {
    padding: 2.5rem 1rem 2rem;
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .products-section {
    padding: 2.5rem 1rem;
  }
  
  .section-header h2 {
    font-size: 1.6rem;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .product-image {
    height: 200px;
    padding: 0.8rem;
  }
  
  .product-info {
    padding: 0.8rem;
  }
  
  .product-info h3 {
    font-size: 1rem;
  }
  
  .view-icon {
    width: 1.8rem;
    height: 1.8rem;
  }
  
  .view-icon svg {
    width: 0.9rem;
    height: 0.9rem;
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
  .products-hero {
    padding: 2rem 0.8rem 1.5rem;
  }
  
  .hero-title {
    font-size: 1.6rem;
  }
  
  .hero-subtitle {
    font-size: 0.9rem;
  }
  
  .products-section {
    padding: 2rem 0.8rem;
  }
  
  .section-header h2 {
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