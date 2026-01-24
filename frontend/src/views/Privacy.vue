<template>
  <div class="privacy">
    <!-- Hero Section -->
    <section class="privacy-hero">
      <div class="hero-background">
        <div class="floating-elements">
          <div class="element element-1"></div>
          <div class="element element-2"></div>
          <div class="element element-3"></div>
        </div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <span>🔒 Your Privacy Matters</span>
        </div>
        <h1 class="hero-title">Privacy <span class="gradient-text">Policy</span></h1>
        <p class="hero-subtitle">
          Your privacy is important to us. Learn how we collect, use, and protect your information with complete transparency.
        </p>
        <div class="last-updated">
          <span>Last Updated: January 24, 2026</span>
        </div>
      </div>
    </section>

    <!-- Privacy Content -->
    <section class="privacy-content">
      <div class="content-container">
        
        <div class="privacy-section">
          <h2>1. Information We Collect</h2>
          <p>When you contact us through our website, we may collect personal information such as:</p>
          <ul>
            <li>Your name and contact details</li>
            <li>Email address and phone number</li>
            <li>Company information and business requirements</li>
            <li>Any other information you provide in your inquiry</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and provide customer support</li>
            <li>Process your requests for products and services</li>
            <li>Send you information about our refrigeration products and services</li>
            <li>Improve our website and customer experience</li>
            <li>Maintain records of our business communications</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>3. Information Security</h2>
          <p>We implement appropriate security measures to protect your personal information:</p>
          <ul>
            <li>Secure data storage and transmission protocols</li>
            <li>Access restricted to authorized personnel only</li>
            <li>Regular security assessments and updates</li>
            <li>Protection from unauthorized access, alteration, or disclosure</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>4. Data Sharing and Disclosure</h2>
          <p>We respect your privacy and do not share your information inappropriately:</p>
          <ul>
            <li>We do not sell, trade, or rent your personal information to third parties</li>
            <li>Information may be shared with trusted service providers who assist our business operations</li>
            <li>All third parties are required to maintain confidentiality</li>
            <li>We may disclose information if required by law or legal process</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>5. Your Rights and Choices</h2>
          <p>You have the following rights regarding your personal information:</p>
          <ul>
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate or incomplete information</li>
            <li>Request deletion of your personal information</li>
            <li>Opt-out of marketing communications at any time</li>
            <li>Withdraw consent for data processing where applicable</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>6. Cookies and Website Analytics</h2>
          <p>Our website may use cookies and similar technologies:</p>
          <ul>
            <li>Essential cookies for website functionality</li>
            <li>Analytics cookies to understand website usage</li>
            <li>You can disable cookies through your browser settings</li>
            <li>Disabling cookies may affect some website features</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>7. Data Retention</h2>
          <p>We retain your personal information only as long as necessary:</p>
          <ul>
            <li>For the purposes outlined in this privacy policy</li>
            <li>To comply with legal and regulatory requirements</li>
            <li>To resolve disputes and enforce our agreements</li>
            <li>You may request deletion of your data at any time</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>8. Updates to This Policy</h2>
          <p>We may update this privacy policy from time to time:</p>
          <ul>
            <li>Changes will be posted on this page with updated date</li>
            <li>Significant changes will be communicated directly</li>
            <li>Continued use of our services constitutes acceptance</li>
            <li>We encourage periodic review of this policy</li>
          </ul>
        </div>

        <div class="privacy-section">
          <h2>9. Contact Information</h2>
          <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
          <div class="contact-details">
            <p><strong>Email:</strong> <a href="mailto:govindafmp@gmail.com">govindafmp@gmail.com</a></p>
            <p><strong>Phone:</strong> <a href="tel:+918925555550">+91 89255 55550</a></p>
            <p><strong>Address:</strong> Plot No. G-1857/B, Road No. K4, Opp. Shree Ram Hospital, Kishan Gate, GIDC, Metoda, Dist-Rajkot - 360021 (Gujarat)</p>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
import { usePageLoader } from '../composables/usePageLoader'

const { showLoader } = usePageLoader()

// Show loader on mount
showLoader(1500)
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

.privacy {
  background: white;
  min-height: 100vh;
}

/* Hero Section */
.privacy-hero {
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
  margin-bottom: 2rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.last-updated {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.9);
  padding: 0.8rem 2rem;
  border-radius: 50px;
  font-size: 0.95rem;
  font-weight: 500;
  display: inline-block;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

/* Privacy Content */
.privacy-content {
  padding: 6rem 5%;
  background: white;
}

.content-container {
  max-width: 800px;
  margin: 0 auto;
}

.privacy-section {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e2e8f0;
}

.privacy-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.privacy-section h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
}

.privacy-section p {
  color: #374151;
  line-height: 1.7;
  margin-bottom: 1rem;
  font-size: 1rem;
}

.privacy-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.privacy-section li {
  color: #374151;
  padding: 0.5rem 0;
  font-size: 1rem;
  line-height: 1.6;
  position: relative;
  padding-left: 1.5rem;
}

.privacy-section li:before {
  content: "•";
  color: #1d6ea6;
  font-weight: bold;
  position: absolute;
  left: 0;
  font-size: 1.2rem;
}

.contact-details {
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  margin-top: 1rem;
}

.contact-details p {
  margin-bottom: 0.8rem;
  color: #374151;
}

.contact-details p:last-child {
  margin-bottom: 0;
}

.contact-details a {
  color: #1d6ea6;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.contact-details a:hover {
  color: #d77838;
}

/* Responsive */
@media (max-width: 1024px) {
  .privacy-hero {
    padding: 5rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 3rem;
  }
}

@media (max-width: 768px) {
  .privacy-hero {
    padding: 4rem 2.5% 3rem;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .privacy-content {
    padding: 4rem 2.5%;
  }
  
  .content-container {
    padding: 0;
  }
  
  .privacy-section {
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
  }
  
  .privacy-section h2 {
    font-size: 1.3rem;
  }
  
  .privacy-section p {
    font-size: 0.95rem;
  }
  
  .privacy-section ul li {
    font-size: 0.95rem;
  }
}

@media (max-width: 426px) {
  .privacy-hero {
    padding: 2.5rem 1rem 2rem;
  }
  
  .hero-title {
    font-size: 1.8rem;
  }
  
  .hero-subtitle {
    font-size: 0.95rem;
  }
  
  .last-updated {
    font-size: 0.8rem;
  }
  
  .privacy-content {
    padding: 2.5rem 1rem;
  }
  
  .privacy-section {
    margin-bottom: 1.2rem;
    padding-bottom: 0.8rem;
  }
  
  .privacy-section h2 {
    font-size: 1.1rem;
  }
  
  .privacy-section p,
  .privacy-section ul li {
    font-size: 0.85rem;
  }
}

@media (max-width: 320px) {
  .privacy-hero {
    padding: 2rem 0.8rem 1.5rem;
  }
  
  .hero-title {
    font-size: 1.6rem;
  }
  
  .hero-subtitle {
    font-size: 0.9rem;
  }
  
  .last-updated {
    font-size: 0.75rem;
  }
  
  .privacy-content {
    padding: 2rem 0.8rem;
  }
  
  .privacy-section {
    margin-bottom: 1rem;
    padding-bottom: 0.6rem;
  }
  
  .privacy-section h2 {
    font-size: 1rem;
  }
  
  .privacy-section p,
  .privacy-section ul li {
    font-size: 0.8rem;
  }
}
</style>