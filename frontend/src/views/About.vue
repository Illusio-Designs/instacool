<template>
  <div class="about">
    <!-- Hero Section -->
    <section class="about-hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="element element-1"></div>
          <div class="element element-2"></div>
          <div class="element element-3"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <span>🏆 15+ Years of Excellence</span>
        </div>
        <h1 class="hero-title">About <span class="gradient-text">INSTA COOLING</span> ENGINEERING</h1>
        <p class="hero-subtitle">
          Leading refrigeration experts with over 15 years of experience in Gujarat, 
          delivering innovative cooling solutions that exceed expectations
        </p>
        
        <div class="hero-stats">
          <div class="stat-card" v-for="(stat, index) in stats" :key="index">
            <div class="stat-number">{{ stat.number }}</div>
            <div class="stat-text">{{ stat.text }}</div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- About Content -->
    <section class="about-content">
      <div class="content-grid">
        <div class="about-card" v-for="(card, index) in aboutCards" :key="index">
          <div class="card-icon">
            <component :is="card.icon" />
          </div>
          <div class="card-content">
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
            <ul v-if="card.items">
              <li v-for="item in card.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Journey Timeline Section -->
    <section class="timeline-section">
      <div class="section-header">
        <h2>Our Journey</h2>
        <p>15+ years of excellence in refrigeration solutions</p>
      </div>
      
      <div class="timeline">
        <div class="timeline-item scroll-animate" v-for="(item, index) in timelineItems" :key="index" :data-index="index">
          <div class="timeline-marker">
            <div class="marker-icon">{{ item.icon }}</div>
          </div>
          <div class="timeline-content">
            <div class="timeline-year">{{ item.year }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="section-header">
        <h2>Our Core Values</h2>
        <p>The principles that guide everything we do and define who we are as a company</p>
      </div>
      
      <div class="values-grid">
        <div class="value-card" v-for="(value, index) in coreValues" :key="index">
          <div class="value-icon-wrapper">
            <component :is="value.icon" class="value-icon" />
          </div>
          <div class="value-content">
            <h4>{{ value.title }}</h4>
            <p>{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-container">
        <div class="cta-content">
          <h2>Ready to Work With Us?</h2>
          <p>Contact us today for professional refrigeration solutions tailored to your needs</p>
          <div class="cta-actions">
            <router-link to="/contact" class="cta-btn primary">
              <span>Get In Touch</span>
              <svg class="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </router-link>
            <router-link to="/products" class="cta-btn secondary">
              <span>View Products</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ShieldCheckIcon, HeartIcon, LightBulbIcon, UserGroupIcon, StarIcon, TrophyIcon, CheckBadgeIcon } from '@heroicons/vue/24/outline'
import { usePageLoader } from '../composables/usePageLoader'

const { showLoader } = usePageLoader()

const stats = ref([
  { number: '500+', text: 'Happy Clients' },
  { number: '15+', text: 'Years Experience' },
  { number: '24/7', text: 'Support' }
])

const aboutCards = ref([
  {
    icon: ShieldCheckIcon,
    title: 'Our Mission',
    description: 'To provide reliable, energy-efficient refrigeration solutions that meet the diverse needs of our clients while maintaining the highest standards of quality and service excellence.'
  },
  {
    icon: UserGroupIcon,
    title: 'Our Services',
    description: 'Comprehensive refrigeration solutions for every business need:',
    items: [
      'Custom refrigeration system design',
      'Professional installation & commissioning',
      'Preventive maintenance programs',
      'Emergency repair services',
      '24/7 technical support'
    ]
  },
  {
    icon: HeartIcon,
    title: 'Why Choose Us',
    description: 'What makes us the preferred choice:',
    items: [
      '15+ years of industry expertise',
      '500+ satisfied customers',
      'Premium quality products',
      'Expert installation team',
      'Comprehensive warranty coverage'
    ]
  },
  {
    icon: LightBulbIcon,
    title: 'Our Commitment',
    description: 'We are committed to excellence in every aspect:',
    items: [
      'Quality and reliability in every product',
      'Customer satisfaction as top priority',
      'Innovation and continuous improvement',
      'Environmental responsibility'
    ]
  }
])

const timelineItems = ref([
  {
    year: '2008',
    title: 'Company Founded',
    description: 'Started our journey with a vision to provide quality refrigeration solutions in Gujarat',
    icon: '🚀'
  },
  {
    year: '2012',
    title: 'Expansion Phase',
    description: 'Expanded our product range and established strong partnerships with leading manufacturers',
    icon: '📈'
  },
  {
    year: '2016',
    title: 'Service Excellence',
    description: 'Launched 24/7 customer support and comprehensive maintenance programs',
    icon: '⭐'
  },
  {
    year: '2020',
    title: 'Digital Innovation',
    description: 'Embraced digital technologies for better customer experience and service delivery',
    icon: '💡'
  }, 
  {
    year: '2024',
    title: 'Market Leadership',
    description: 'Achieved 500+ satisfied customers and established ourselves as Gujarat\'s trusted refrigeration partner',
    icon: '🏆'
  }
])

const coreValues = ref([
  {
    icon: CheckBadgeIcon,
    title: 'Quality First',
    description: 'We never compromise on quality and ensure every product meets the highest standards'
  },
  {
    icon: HeartIcon,
    title: 'Customer Focus',
    description: 'Our customers are at the heart of everything we do, driving our commitment to excellence'
  },
  {
    icon: StarIcon,
    title: 'Innovation',
    description: 'We continuously innovate to provide cutting-edge refrigeration solutions'
  },
  {
    icon: TrophyIcon,
    title: 'Reliability',
    description: 'We build lasting relationships through consistent, dependable service and support'
  }
])

// Scroll animation for timeline
onMounted(() => {
  // Show loader
  showLoader(1500)
  
  setTimeout(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -20px 0px'
    }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const index = entry.target.dataset.index
      const isEven = index % 2 === 1
      
      if (entry.isIntersecting) {
        // Animate in
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateX(0) translateY(0)'
        entry.target.classList.add('animate-in')
        
        // Staggered animation for marker and content
        setTimeout(() => {
          const marker = entry.target.querySelector('.timeline-marker')
          if (marker) {
            marker.style.transform = 'scale(1)'
            marker.style.opacity = '1'
          }
        }, 200)
        
        setTimeout(() => {
          const content = entry.target.querySelector('.timeline-content')
          if (content) {
            content.style.transform = 'translateX(0)'
            content.style.opacity = '1'
          }
        }, 400)
      } else {
        // Animate out
        entry.target.style.opacity = '0'
        entry.target.classList.remove('animate-in')
        
        // Reset to initial state
        if (isEven) {
          entry.target.style.transform = 'translateX(50px)'
        } else {
          entry.target.style.transform = 'translateX(-50px)'
        }
        
        // Reset marker and content
        const marker = entry.target.querySelector('.timeline-marker')
        const content = entry.target.querySelector('.timeline-content')
        
        if (marker) {
          marker.style.transform = 'scale(0.5)'
          marker.style.opacity = '0'
        }
        
        if (content) {
          content.style.opacity = '0'
          if (isEven) {
            content.style.transform = 'translateX(20px)'
          } else {
            content.style.transform = 'translateX(-20px)'
          }
        }
      }
    })
  }, observerOptions)

  // Observe all timeline items
  document.querySelectorAll('.scroll-animate').forEach((item) => {
    observer.observe(item)
  })
  }, 1600)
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

.about {
  background: white;
  min-height: 100vh;
}

/* Hero Section */
.about-hero {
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
  font-size: 3.5rem;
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

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-top: 3rem;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.stat-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-5px);
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #d77838;
  margin-bottom: 0.5rem;
}

.stat-text {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  font-size: 0.9rem;
}

/* About Content */
.about-content {
  padding: 6rem 5%;
  background: white;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.about-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.about-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(29, 110, 166, 0.1);
}

.card-icon {
  width: 3rem;
  height: 3rem;
  background: linear-gradient(135deg, #1d6ea6, #d77838);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-bottom: 1.5rem;
  transition: all 0.3s ease;
  flex-shrink: 0;
  padding: 6px;
}

.about-card:hover .card-icon {
  transform: scale(1.05);
}

.card-content h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1rem;
}

.card-content p {
  color: #64748b;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.card-content ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.card-content li {
  color: #374151;
  padding: 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.card-content li:hover {
  color: #1d6ea6;
  transform: translateX(5px);
}

.card-content li:before {
  content: "✓";
  background: #1d6ea6;
  color: white;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: bold;
  flex-shrink: 0;
}

/* Timeline Section with Scroll Animation */
.timeline-section {
  padding: 6rem 5%;
  background: #f8fafc;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-header h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
}

.section-header p {
  font-size: 1.1rem;
  color: #64748b;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 3px;
  background: linear-gradient(180deg, #1d6ea6, #d77838);
  transform: translateX(-50%);
}

.timeline-item {
  display: flex;
  align-items: center;
  margin-bottom: 4rem;
  position: relative;
  opacity: 1;
  transition: all 0.6s ease;
}

.timeline-item:nth-child(odd) {
  flex-direction: row;
  transform: translateX(-50px);
}

.timeline-item:nth-child(even) {
  flex-direction: row-reverse;
  transform: translateX(50px);
}

.timeline-item.animate-in {
  opacity: 1;
  transform: translateX(0);
}

.timeline-marker {
  width: 70px;
  height: 70px;
  background: white;
  border: 4px solid #1d6ea6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
  margin: 0 2rem;
  box-shadow: 0 8px 25px rgba(29, 110, 166, 0.2);
  opacity: 1;
  transform: scale(1);
  transition: all 0.4s ease 0.2s;
}

.timeline-content {
  flex: 1;
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;
  transition: all 0.4s ease 0.4s;
  opacity: 1;
  transform: translateX(0);
}

.timeline-item:nth-child(even) .timeline-content {
  transform: translateX(0);
}

.timeline-content:hover {
  transform: translateY(-5px) translateX(0);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
}

.marker-icon {
  font-size: 1.8rem;
}

.timeline-year {
  background: linear-gradient(135deg, #1d6ea6, #d77838);
  color: white;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 1rem;
}

.timeline-content h3 {
  font-size: 1.3rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.8rem;
}

.timeline-content p {
  color: #64748b;
  line-height: 1.6;
  margin: 0;
  font-size: 0.95rem;
}

/* Values Section */
.values-section {
  padding: 6rem 5%;
  background: white;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-header h2 {
  font-size: 2.5rem;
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

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.value-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  text-align: center;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.value-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(29, 110, 166, 0.15);
  border-color: #1d6ea6;
}

.value-icon-wrapper {
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, #1d6ea6, #d77838);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  transition: all 0.3s ease;
}

.value-card:hover .value-icon-wrapper {
  transform: scale(1.1);
  box-shadow: 0 8px 20px rgba(29, 110, 166, 0.3);
}

.value-icon {
  width: 2rem;
  height: 2rem;
  color: white;
}

.value-content h4 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
  transition: all 0.3s ease;
}

.value-card:hover .value-content h4 {
  color: #1d6ea6;
}

.value-content p {
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0;
  transition: all 0.3s ease;
}

.value-card:hover .value-content p {
  color: #374151;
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
  .about-hero {
    padding: 5rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .hero-stats {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.5rem;
    justify-content: center;
  }
  
  .stat-card {
    flex: 1;
    min-width: 140px;
    max-width: 180px;
    padding: 1.5rem;
  }
  
  .content-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
  
  .values-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

@media (max-width: 768px) {
  .about-hero {
    padding: 4rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .hero-stats {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.2rem;
    justify-content: center;
  }
  
  .stat-card {
    flex: 1;
    min-width: 140px;
    max-width: 180px;
    padding: 1.3rem;
  }
  
  .about-content {
    padding: 4rem 2.5%;
  }
  
  .content-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .about-card {
    padding: 2rem 1.5rem;
  }
  
  .timeline-section {
    padding: 4rem 2.5%;
  }
  
  .section-header h2 {
    font-size: 2rem;
  }
  
  .section-header p {
    font-size: 1rem;
  }
  
  .timeline::before {
    left: 30px;
  }
  
  .timeline-item {
    flex-direction: row !important;
  }
  
  .timeline-item:nth-child(odd),
  .timeline-item:nth-child(even) {
    transform: translateX(0);
  }
  
  .timeline-marker {
    margin: 0 1.5rem 0 0;
    width: 60px;
    height: 60px;
  }
  
  .marker-icon {
    font-size: 1.5rem;
  }
  
  .timeline-content {
    padding: 1.5rem;
  }
  
  .timeline-year {
    font-size: 1rem;
  }
  
  .timeline-content h3 {
    font-size: 1.2rem;
  }
  
  .values-section {
    padding: 4rem 2.5%;
  }
  
  .values-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .value-card {
    padding: 2rem 1.5rem;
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
  .about-hero {
    padding: 2.5rem 1rem 2rem;
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .hero-stats {
    gap: 1rem;
    align-items: center;
  }
  
  .stat-card {
    width: 100%;
    max-width: 250px;
    padding: 1rem;
  }
  
  .stat-number {
    font-size: 1.6rem;
  }
  
  .about-content,
  .timeline-section,
  .values-section {
    padding: 2.5rem 1rem;
  }
  
  .section-header h2 {
    font-size: 1.6rem;
  }
  
  .content-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .about-card {
    padding: 1.2rem 0.8rem;
  }
  
  .timeline-marker {
    width: 45px;
    height: 45px;
    margin: 0 0.8rem 0 0;
  }
  
  .marker-icon {
    font-size: 1rem;
  }
  
  .timeline-content {
    padding: 1rem;
  }
  
  .timeline-content h3 {
    font-size: 1rem;
  }
  
  .values-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .value-card {
    padding: 1.2rem 0.8rem;
  }
  
  .value-icon {
    width: 1.8rem;
    height: 1.8rem;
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
  .about-hero {
    padding: 2rem 0.8rem 1.5rem;
  }
  
  .hero-title {
    font-size: 1.6rem;
  }
  
  .hero-subtitle {
    font-size: 0.9rem;
  }
  
  .stat-card {
    padding: 0.8rem;
    min-width: 140px;
  }
  
  .stat-number {
    font-size: 1.4rem;
  }
  
  .about-content,
  .timeline-section,
  .values-section {
    padding: 2rem 0.8rem;
  }
  
  .section-header h2 {
    font-size: 1.4rem;
  }
  
  .about-card {
    padding: 1rem 0.6rem;
  }
  
  .timeline-marker {
    width: 40px;
    height: 40px;
    margin: 0 0.6rem 0 0;
  }
  
  .marker-icon {
    font-size: 0.9rem;
  }
  
  .timeline-content {
    padding: 0.8rem;
  }
  
  .timeline-content h3 {
    font-size: 0.95rem;
  }
  
  .value-card {
    padding: 1rem 0.6rem;
  }
  
  .value-icon {
    width: 1.6rem;
    height: 1.6rem;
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