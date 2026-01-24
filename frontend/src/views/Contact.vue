<template>
  <div class="contact">
    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="element element-1"></div>
          <div class="element element-2"></div>
          <div class="element element-3"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <span>📞 24/7 Support Available</span>
        </div>
        <h1 class="hero-title">Get In <span class="gradient-text">Touch</span> With Us</h1>
        <p class="hero-subtitle">
          Ready to discuss your refrigeration needs? Our experts are here to help you find the perfect cooling solution
        </p>
        
        <div class="quick-contact">
          <a href="tel:+918925555550" class="quick-contact-btn">
            <PhoneIcon class="btn-icon" />
            <span>Call Now</span>
          </a>
          <a href="mailto:govindafmp@gmail.com" class="quick-contact-btn">
            <EnvelopeIcon class="btn-icon" />
            <span>Email Us</span>
          </a>
        </div>
      </div>
    </section>
    
    <!-- Contact Content -->
    <section class="contact-content">
      <div class="contact-info">
        <div class="section-header">
          <h2>Contact Information</h2>
        </div>
        
        <div class="info-cards">
          <div class="info-card" v-for="(info, index) in contactInfo" :key="index">
            <div class="card-icon">
              <component :is="info.icon" />
            </div>
            <div class="card-content">
              <h3>{{ info.title }}</h3>
              <div v-if="info.link">
                <a :href="info.link" class="contact-link">{{ info.value }}</a>
              </div>
              <div v-else>
                <p>{{ info.value }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="contact-form-section">
        <div class="form-header">
          <h2>Send Us a Message</h2>
          <p>Fill out the form and we'll get back to you within 24 hours</p>
        </div>
        
        <form class="contact-form" @submit.prevent="handleSubmit">
          <div class="form-group">
            <div class="input-group">
              <input 
                type="text" 
                v-model="form.name" 
                placeholder="Your Name" 
                required 
                class="form-input"
              />
              <div class="input-icon">
                <UserIcon />
              </div>
            </div>
            <div class="input-group">
              <input 
                type="email" 
                v-model="form.email" 
                placeholder="Your Email" 
                required 
                class="form-input"
              />
              <div class="input-icon">
                <EnvelopeIcon />
              </div>
            </div>
          </div>
          
          <div class="form-group">
            <div class="input-group">
              <input 
                type="tel" 
                v-model="form.phone" 
                placeholder="Phone Number" 
                class="form-input"
              />
              <div class="input-icon">
                <PhoneIcon />
              </div>
            </div>
            <div class="input-group">
              <select v-model="form.subject" class="form-input">
                <option value="">Select Product Interest</option>
                <option value="deep-freezer">Deep Freezer</option>
                <option value="display-chiller">Display Chiller</option>
                <option value="cold-storage">Cold Storage Room</option>
                <option value="ice-machine">Ice Machine</option>
                <option value="maintenance">Maintenance Service</option>
                <option value="other">Other</option>
              </select>
              <div class="input-icon">
                <TagIcon />
              </div>
            </div>
          </div>
          
          <div class="input-group full-width">
            <textarea 
              v-model="form.message" 
              placeholder="Tell us about your refrigeration requirements..." 
              rows="4" 
              required 
              class="form-input textarea-input"
            ></textarea>
            <div class="input-icon textarea-icon">
              <ChatBubbleLeftRightIcon />
            </div>
          </div>
          
          <button type="submit" class="submit-btn" :class="{ loading: isSubmitting }">
            <template v-if="!isSubmitting">
              <PaperAirplaneIcon class="btn-icon" />
              <span>Send Message</span>
            </template>
            <template v-else>
              <div class="spinner"></div>
              <span>Sending...</span>
            </template>
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { EnvelopeIcon, PhoneIcon, MapPinIcon, UserIcon, TagIcon, ChatBubbleLeftRightIcon, PaperAirplaneIcon } from '@heroicons/vue/24/outline'
import { usePageLoader } from '../composables/usePageLoader'

const { showLoader } = usePageLoader()

// Show loader on mount
showLoader(1500)

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)

const contactInfo = ref([
  {
    icon: PhoneIcon,
    title: 'Phone',
    value: '+91 89255 55550',
    link: 'tel:+918925555550',
    label: 'Call us anytime'
  },
  {
    icon: EnvelopeIcon,
    title: 'Email',
    value: 'govindafmp@gmail.com',
    link: 'mailto:govindafmp@gmail.com',
    label: 'Send us an email'
  },
  {
    icon: MapPinIcon,
    title: 'Address',
    value: 'Plot No. G-1857/B, Road No. K4, Opp. Shree Ram Hospital, Kishan Gate, GIDC, Metoda, Dist-Rajkot - 360021 (Gujarat)',
    label: 'Visit our office'
  }
])

const handleSubmit = async () => {
  isSubmitting.value = true
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  alert('Thank you! We will contact you within 24 hours.')
  form.value = { name: '', email: '', phone: '', subject: '', message: '' }
  isSubmitting.value = false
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

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes shimmer {
  0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
  100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.contact {
  background: white;
  min-height: 100vh;
}

/* Hero Section */
.contact-hero {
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
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.quick-contact {
  display: flex;
  justify-content: center;
  gap: 2rem;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.quick-contact-btn {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.7rem 1.3rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.quick-contact-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.quick-contact-btn .btn-icon {
  width: 1.2rem;
  height: 1.2rem;
}

/* Contact Content */
.contact-content {
  padding: 6rem 5%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.contact-info {
  display: flex;
  flex-direction: column;
}

.section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.section-header h2 {
  font-size: 1.8rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0;
}

.info-cards {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.info-card {
  background: white;
  padding: 1.2rem;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
}

.info-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(29, 110, 166, 0.1);
}

.contact-content .card-icon {
  width: 2rem;
  height: 2rem;
  background: linear-gradient(135deg, #1d6ea6, #d77838);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  transition: all 0.3s ease;
  padding: 6px;
}

.contact-content .info-card:hover .card-icon {
  transform: scale(1.05);
}

.card-content h3 {
  font-size: 1rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.3rem;
}

.contact-link {
  color: #64748b;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.3s ease;
}

.contact-link:hover {
  color: #d77838;
}

.card-content p {
  color: #64748b;
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 0;
  font-size: 0.9rem;
}

/* Contact Form */
.contact-form-section {
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  position: relative;
  overflow: hidden;
}



.form-header {
  text-align: center;
  margin-bottom: 2rem;
}

.form-header h2 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: #64748b;
  font-size: 1rem;
}

.contact-form {
  display: grid;
  gap: 1.5rem;
}

.form-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.input-group {
  position: relative;
}

.input-group.full-width {
  grid-column: 1 / -1;
}

.form-input {
  width: 100%;
  padding: 1rem 1.2rem 1rem 3.5rem;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-family: inherit;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f9fafb;
}

.textarea-input {
  resize: vertical;
  min-height: 120px;
  padding-top: 1rem;
  line-height: 1.5;
}

.form-input:focus {
  outline: none;
  border-color: #1d6ea6;
  background: white;
  box-shadow: 0 0 0 3px rgba(29, 110, 166, 0.1);
  transform: translateY(-2px);
}

.input-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.2rem;
  height: 1.2rem;
  color: #9ca3af;
  pointer-events: none;
  transition: all 0.3s ease;
}

.textarea-icon {
  top: 1rem;
  transform: translateY(0);
}

.form-input:focus + .input-icon {
  transform: translateY(-50%) scale(1.1);
  color: #1d6ea6;
}

.textarea-input:focus + .textarea-icon {
  transform: translateY(0) scale(1.1);
  color: #1d6ea6;
}

.form-input::placeholder {
  color: #9ca3af;
}

.submit-btn {
  background: linear-gradient(135deg, #1d6ea6 0%, #2a6389 100%);;
  color: white;
  border: none;
  padding: 0.8rem 1.8rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  box-shadow: 0 3px 8px rgba(29, 110, 166, 0.3);
  position: relative;
  overflow: hidden;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(29, 110, 166, 0.4);
}

.submit-btn.loading {
  cursor: not-allowed;
  opacity: 0.8;
}

.submit-btn .btn-icon {
    width: 1.1rem;
    height: 1.1rem;
    transition: transform 0.3s ease;
}

.submit-btn:hover .btn-icon {
  transform: translateX(3px);
}

.spinner {
  width: 1.3rem;
  height: 1.3rem;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Responsive */
@media (max-width: 1024px) {
  .contact-hero {
    padding: 4rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 2.8rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .quick-contact {
    flex-direction: row;
    justify-content: center;
    gap: 1.5rem;
  }
  
  .quick-contact-btn {
    padding: 0.7rem 1.3rem;
    font-size: 0.9rem;
  }
  
  .contact-content {
    padding: 5rem 2.5%;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
  
  .contact-form-section {
    padding: 2rem;
  }
}

@media (max-width: 768px) {
  .contact-hero {
    padding: 4rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 2.2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .quick-contact {
    flex-direction: row;
    justify-content: center;
    gap: 1rem;
  }
  
  .quick-contact-btn {
    flex: 1;
    max-width: 200px;
    justify-content: center;
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
  }
  
  .contact-content {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding: 4rem 2.5%;
  }
  
  .form-group {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .contact-form-section {
    padding: 2rem;
  }
  
  .form-header h2 {
    font-size: 1.6rem;
  }
  
  .form-header p {
    font-size: 0.95rem;
  }
  
  .form-input {
    padding: 0.9rem 1rem 0.9rem 3rem;
    font-size: 0.95rem;
  }
  
  .textarea-input {
    min-height: 100px;
  }
  
  .submit-btn {
    padding: 0.9rem 2rem;
    font-size: 1rem;
  }
}

@media (max-width: 426px) {
  .contact-hero {
    padding: 2.5rem 1rem 2rem;
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .quick-contact {
    align-items: center;
    gap: 0.8rem;
  }
  
  .quick-contact-btn {
    width: 100%;
    max-width: 250px;
    justify-content: center;
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
  }
  
  .contact-content {
    padding: 2.5rem 1rem;
  }
  
  .info-card {
    padding: 0.8rem;
  }
  
  .card-content h3 {
    font-size: 0.9rem;
  }
  
  .card-content p,
  .contact-link {
    font-size: 0.8rem;
  }
  
  .contact-form-section {
    padding: 1.2rem;
  }
  
  .form-header h2 {
    font-size: 1.4rem;
  }
  
  .form-input {
    padding: 0.7rem 0.8rem 0.7rem 2.5rem;
    font-size: 0.85rem;
  }
  
  .input-icon {
    width: 0.9rem;
    height: 0.9rem;
    left: 0.8rem;
  }
  
  .submit-btn {
    padding: 0.7rem 1.2rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 320px) {
  .contact-hero {
    padding: 2rem 0.8rem 1.5rem;
  }
  
  .hero-title {
    font-size: 1.6rem;
  }
  
  .hero-subtitle {
    font-size: 0.9rem;
  }
  
  .quick-contact-btn {
    padding: 0.6rem 1rem;
    font-size: 0.85rem;
  }
  
  .contact-content {
    padding: 2rem 0.8rem;
  }
  
  .info-card {
    padding: 0.7rem;
  }
  
  .contact-form-section {
    padding: 1rem;
  }
  
  .form-header h2 {
    font-size: 1.2rem;
  }
  
  .form-input {
    padding: 0.6rem 0.7rem 0.6rem 2.2rem;
    font-size: 0.8rem;
  }
  
  .input-icon {
    width: 0.8rem;
    height: 0.8rem;
    left: 0.7rem;
  }
  
  .submit-btn {
    padding: 0.6rem 1rem;
    font-size: 0.85rem;
  }
}
</style>
.card-content h3 {

