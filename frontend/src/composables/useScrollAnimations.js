import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollAnimations() {
  const animatedElements = ref([])

  const observeElements = () => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
            // Add staggered animation for child elements
            const children = entry.target.querySelectorAll('.animate-child')
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('animate-in')
              }, index * 100)
            })
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    // Observe all elements with animation classes
    const elementsToAnimate = document.querySelectorAll(
      '.animate-on-scroll, .section-header, .feature-card, .product-card, .stat-card, .info-card, .timeline-item, .about-card, .contact-form, .privacy-section'
    )
    
    elementsToAnimate.forEach((el) => {
      observer.observe(el)
    })

    return observer
  }

  onMounted(() => {
    // Small delay to ensure DOM is ready
    setTimeout(() => {
      observeElements()
    }, 100)
  })

  return {
    animatedElements
  }
}