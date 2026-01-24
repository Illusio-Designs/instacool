<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-main">
        <div class="footer-brand">
          <img src="/instacool logo.png" alt="Instacool Logo" class="footer-logo" />
          <p class="footer-description">
            Leading provider of premium refrigeration and cooling solutions across Gujarat. 
            Trusted by businesses for reliable, energy-efficient equipment.
          </p>
          <div class="social-links">
            <a href="#" class="social-link">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" class="social-link">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
              </svg>
            </a>
            <a href="#" class="social-link">
              <svg fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div class="footer-links">
          <div class="link-group">
            <h4>Quick Links</h4>
            <router-link to="/">Home</router-link>
            <router-link to="/products">Products</router-link>
            <router-link to="/about">About Us</router-link>
            <router-link to="/contact">Contact</router-link>
            <router-link to="/privacy">Privacy Policy</router-link>
          </div>
          
          <div class="link-group">
            <h4>Contact Info</h4>
            <div class="contact-item">
              <EnvelopeIcon class="contact-icon" />
              <a href="mailto:govindafmp@gmail.com">govindafmp@gmail.com</a>
            </div>
            <div class="contact-item">
              <PhoneIcon class="contact-icon" />
              <a href="tel:+918925555550">+91 89255 55550</a>
            </div>
            <div class="contact-item">
              <MapPinIcon class="contact-icon" />
              <span>Plot No. G-1857/B, Road No. K4, Opp. Shree Ram Hospital, Kishan Gate, GIDC, Metoda, Dist-Rajkot - 360021 (Gujarat)</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="footer-bottom">
        <div class="footer-bottom-content">
          <p class="copyright">&copy; 2026 INSTA COOLING ENGINEERING. All rights reserved.</p>
          <p class="credits">
            Design & Develop with ❤️ by 
            <a href="https://www.illusiodesigns.agency/" target="_blank" rel="noopener noreferrer" class="illusio-link">
              Illusio Designs
            </a>
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from '@heroicons/vue/24/outline'
</script>

<style scoped>
.footer {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  color: white;
  position: relative;
  overflow: hidden;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(29, 110, 166, 0.05) 0%, rgba(215, 120, 56, 0.05) 100%);
}

.footer-content {
  position: relative;
  z-index: 2;
}

.footer-main {
  padding: 3rem 5% 3rem;
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 5rem;
  align-items: start;
}

.footer-brand {
  max-width: 450px;
}

.footer-logo {
  height: 80px;
  width: auto;
  object-fit: contain;
  margin-bottom: 2rem;
  background: white;
  padding: 0.8rem;
  border-radius: 16px;
  transition: transform 0.3s ease;
}

.footer-logo:hover {
  opacity: 0.8;
}

.footer-description {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.7;
  font-size: 1.1rem;
  margin-bottom: 2rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 45px;
  height: 45px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.social-link:hover {
  background: #1d6ea6;
  border-color: #1d6ea6;
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(29, 110, 166, 0.3);
}

.social-link svg {
  width: 20px;
  height: 20px;
}

.footer-links {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
}

.link-group h4 {
  color: white;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 2rem;
  position: relative;
}

.link-group h4::after {
  content: '';
  position: absolute;
  bottom: -0.5rem;
  left: 0;
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, #1d6ea6, #d77838);
  border-radius: 2px;
}

.link-group a {
  display: block;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 1rem;
  padding: 0.3rem 0;
}

.link-group a:hover {
  color: #d77838;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.6;
}

.contact-icon {
  width: 1.3rem;
  height: 1.3rem;
  color: #1d6ea6;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.contact-item a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
}

.contact-item a:hover {
  color: #d77838;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 1rem 5%;
}

.footer-bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.copyright {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  margin: 0;
}

.credits {
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  margin: 0;
}

.illusio-link {
  color: #d77838;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
}

.illusio-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: #d77838;
  transition: width 0.3s ease;
}

.illusio-link:hover::after {
  width: 100%;
}

.illusio-link:hover {
  color: #1d6ea6;
}

/* Responsive */
@media (max-width: 768px) {
  .footer-main {
    grid-template-columns: 1fr;
    gap: 3rem;
    padding: 3rem 2.5% 2rem;
  }
  
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  .footer-bottom {
    padding: 2rem 2.5%;
  }
  
  .footer-bottom-content {
    flex-direction: row;
    justify-content: space-between;
    text-align: left;
    gap: 1rem;
  }
}

@media (max-width: 426px) {
  .footer-main {
    padding: 2.5rem 1rem 1.5rem;
    gap: 2rem;
  }
  
  .footer-brand,
  .footer-links,
  .link-group,
  .contact-item {
    text-align: left;
  }
  
  .footer-links {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .footer-logo {
    height: 60px;
    margin-bottom: 1.5rem;
  }
  
  .footer-description {
    font-size: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .social-links {
    justify-content: flex-start;
  }
  
  .social-link {
    width: 40px;
    height: 40px;
  }
  
  .social-link svg {
    width: 18px;
    height: 18px;
  }
  
  .link-group h4 {
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
  }
  
  .link-group a {
    font-size: 0.95rem;
    padding: 0.25rem 0;
  }
  
  .contact-item {
    margin-bottom: 1.2rem;
    font-size: 0.95rem;
  }
  
  .contact-icon {
    width: 1.1rem;
    height: 1.1rem;
  }
  
  .footer-bottom {
    padding: 1.5rem 1rem;
  }
  
  .footer-bottom-content {
    text-align: left;
  }
  
  .copyright,
  .credits {
    font-size: 0.9rem;
  }
}

@media (max-width: 320px) {
  .footer-main {
    padding: 2rem 0.8rem 1rem;
    gap: 1.5rem;
  }
  
  .footer-logo {
    height: 50px;
    margin-bottom: 1rem;
  }
  
  .footer-description {
    font-size: 0.95rem;
    margin-bottom: 1rem;
  }
  
  .social-link {
    width: 36px;
    height: 36px;
  }
  
  .social-link svg {
    width: 16px;
    height: 16px;
  }
  
  .link-group h4 {
    font-size: 1rem;
    margin-bottom: 1rem;
  }
  
  .link-group a {
    font-size: 0.9rem;
  }
  
  .contact-item {
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }
  
  .footer-bottom {
    padding: 1rem 0.8rem;
  }
  
  .copyright,
  .credits {
    font-size: 0.85rem;
  }
}
</style>