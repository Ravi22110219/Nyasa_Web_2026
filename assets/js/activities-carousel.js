// assets/js/activities-carousel.js
// Activities Carousel - Infinite Loop with Page Navigation

// Make function globally available
window.initActivitiesCarousel = function () {
  // Activity data with mapping to page sections

const activitiesData = [
    {
      title: 'Chetana Initiative',
      description: 'Supporting children at Nyasa School through foundational learning, regular educational sessions, and the Pathway Programme.',
      category: 'education',
      date: '2026–27 - Ongoing',
      image: './assets/images/chetana/chetana.jpg',
      stats: {
        participants: 'Nyasa School',
        duration: 'Weekly Sessions',
      },
      tags: ['Foundational Learning', 'NCERT', 'Pathway Programme'],
      location: 'Nyasa School, IITGN',
      pageId: 'chetana',
      pageUrl: 'activities.html',
    },
    {
      title: 'Akanksha Programme',
      description: 'Empowering children at Basan through learning and mentorship. The programme supports Grades 6–8 and prepares younger students in Grades 4–5 for JNV and Gyansetu entrance examinations.',
      category: 'education',
      date: '2026–27 - Ongoing',
      image: './assets/images/akanksha/Akanksha 3 (1).jpg',
      stats: {
        participants: 'Basan School',
        duration: 'Ongoing Programme',
      },
      tags: ['Government School', 'Mentorship', 'JNV & Gyansetu Preparation'],
      location: 'Basan',
      pageId: 'akanksha',
      pageUrl: 'activities.html',
    },
    {
      title: 'Summer & Winter Camps',
      description: 'Annual summer and winter camps for children from nearby villages, featuring creative activities, science, sports, computer literacy, and opportunities to explore new interests.',
      category: 'summer-camp',
      date: 'Annual Programmes',
      image: './assets/images/gallery/summercamp2026 (1).JPG',
      stats: {
        participants: 'Nearby Village Children',
        duration: 'Seasonal Camps',
      },
      tags: ['Summer Camp', 'Winter Camp', 'Art & Science', 'Sports'],
      location: 'IIT Gandhinagar and Nearby Villages',
      pageId: 'summer-camp',
      pageUrl: 'summercamp.html#camps',
    },
    {
      title: 'Sanjeevani Health Camps',
      description: 'Organizing health camps in nearby villages to provide medical checkups, medication, health awareness, and follow-up support.',
      category: 'healthcare',
      date: 'January 11, 2026',
      image: './assets/images/sanjeevani/sanjeevani2025.JPG',
      stats: {
        participants: '500+ People',
        duration: '10th Camp',
      },
      tags: ['Health Checkups', 'Medication', 'Health Awareness'],
      location: 'Giyod Village',
      pageId: 'sanjeevani',
      pageUrl: 'sanjeevani.html#health-camps',
    },
    {
      title: 'Festivals with Nyasa Kids',
      description: 'Celebrating festivals such as Diwali, Holi, Ganesh Chaturthi, Onam, and Raksha Bandhan with Nyasa children through cultural activities, gifts, and shared experiences.',
      category: 'cultural',
      date: 'Throughout the Year',
      image: './assets/images/gallery/diwali.JPG',
      stats: {
        participants: 'Nyasa Children',
        duration: 'Year-round Celebrations',
      },
      tags: ['Diwali', 'Holi', 'Ganesh Chaturthi', 'Onam'],
      location: 'IIT Gandhinagar and Nearby Villages',
      pageId: 'festivals',
      pageUrl: 'gallery.html?filter=festivals#gallery-grid',
    },
    {
      title: 'School Events & Activities',
      description: 'Beyond regular classes, children enjoy playtime, Art@IITGN activities, and events organized with the wider IITGN community.',
      category: 'community',
      date: 'Throughout the Year',
      image: './assets/images/gallery/nyasa_school_2026_1.jpg',
      stats: {
        participants: 'Nyasa Children',
        duration: 'Year-round Activities',
      },
      tags: ['Playtime', 'Art@IITGN', 'IITGN Community'],
      location: 'Nyasa School, IITGN',
      pageId: 'school-events',
      pageUrl: 'gallery.html?filter=otherActivities#gallery-grid',
    },
    {
      title: 'Distribution Drives',
      description: 'Monthly distribution drives at various locations, providing essential items to communities.',
      category: 'community',
      date: 'Monthly Drives',
      image: './assets/images/events/distribution-drives-2026.jpg',
      stats: {
        participants: 'Multiple Communities',
        duration: 'Monthly Drives',
      },
      tags: ['Clothing', 'Footwear', 'Bedding', 'Essentials'],
      location: 'Various Locations',
      pageId: 'distribution-drive',
      pageUrl: 'distribution.html',
    },
]
  // Check if carousel elements exist
  const carouselTrack = document.querySelector('.activities-carousel-track')
  const carouselDots = document.querySelector('.carousel-dots')
  const prevBtn = document.querySelector('.carousel-control.prev')
  const nextBtn = document.querySelector('.carousel-control.next')

  if (!carouselTrack) {
    console.log('Activities carousel track not found, will retry in 500ms')
    setTimeout(window.initActivitiesCarousel, 500)
    return
  }

  console.log(
    'Initializing activities carousel with',
    activitiesData.length,
    'activities',
  )

  let currentSlide = 0
  let slidesPerView = getSlidesPerView()
  let totalSlides = activitiesData.length
  let isAnimating = false

  // Function to navigate to activity page
  function navigateToActivity(activity) {
    const targetPage = activity.pageUrl || 'activities.html'
    const targetId = activity.pageId

    // Store the target section ID in sessionStorage before navigation
    sessionStorage.setItem('scrollToActivity', targetId)

    // Navigate to the activities page
    window.location.href = targetPage
  }

  // Create activity cards
  function createActivityCards() {
    // Clear existing cards
    carouselTrack.innerHTML = ''

    // Duplicate cards for infinite loop effect
    const duplicatedData = [...activitiesData, ...activitiesData]

    duplicatedData.forEach((activity, index) => {
      const card = document.createElement('div')
      card.className = 'activity-card'
      card.setAttribute('data-index', index % totalSlides)
      card.setAttribute('data-activity-id', activity.pageId)

      // Create the learn more button with click handler
      const learnMoreBtn = document.createElement('a')
      learnMoreBtn.href = '#'
      learnMoreBtn.className = 'activity-link'
      learnMoreBtn.innerHTML = 'Learn More <i class="fas fa-arrow-right"></i>'

      // Add click event listener
      learnMoreBtn.addEventListener('click', (e) => {
        e.preventDefault()
        navigateToActivity(activity)
      })

      card.innerHTML = `
        <div class="activity-image-container">
          <img src="${activity.image}" alt="${activity.title}" class="activity-image" loading="lazy" onerror="this.src='./assets/images/placeholder.jpg'; this.onerror=null;">
          <div class="activity-overlay">
            <div class="activity-stats">
              <span class="stat">
                <i class="fas fa-users"></i>
                ${activity.stats.participants}
              </span>
              <span class="stat">
                <i class="fas fa-clock"></i>
                ${activity.stats.duration}
              </span>
            </div>
          </div>
        </div>
        
        <div class="activity-content">
          <h3 class="activity-title">${activity.title}</h3>
          <p class="activity-description">${activity.description}</p>
          
          <div class="activity-tags">
            ${activity.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
          
          <div class="activity-footer">
            <div class="activity-location">
              <i class="fas fa-map-marker-alt"></i>
              <span>${activity.location}</span>
            </div>
          </div>
        </div>
      `

      // Append the learn more button to the footer
      const footer = card.querySelector('.activity-footer')
      footer.appendChild(learnMoreBtn)

      carouselTrack.appendChild(card)
    })

    // Create dots for navigation
    if (carouselDots) {
      createDots()
    }

    // Update carousel position
    updateCarousel()
  }

  function getCategoryLabel(category) {
    const labels = {
      education: 'Education',
      'summer-camp': 'Summer Camp',
      healthcare: 'Healthcare',
      community: 'Community',
      cultural: 'Cultural',
      environment: 'Environment',
    }
    return labels[category] || 'Activity'
  }

  function getSlidesPerView() {
    if (window.innerWidth < 768) return 1
    if (window.innerWidth < 1024) return 2
    return 3
  }

  function createDots() {
    carouselDots.innerHTML = ''
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button')
      dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`)
      dot.addEventListener('click', () => goToSlide(i))
      carouselDots.appendChild(dot)
    }
  }

  function updateCarousel() {
    if (isAnimating || !carouselTrack.children.length) return

    isAnimating = true

    const cardWidth = carouselTrack.children[0].offsetWidth + 32 // including gap
    const offset = -currentSlide * cardWidth

    carouselTrack.style.transform = `translateX(${offset}px)`

    // Update dots
    if (carouselDots) {
      const dots = document.querySelectorAll('.carousel-dot')
      const actualIndex = currentSlide % totalSlides
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === actualIndex)
      })
    }

    // Handle infinite loop
    setTimeout(() => {
      if (currentSlide >= totalSlides) {
        currentSlide = 0
        carouselTrack.style.transition = 'none'
        carouselTrack.style.transform = `translateX(0px)`
        setTimeout(() => {
          carouselTrack.style.transition = 'transform 0.5s ease-in-out'
        }, 50)
      }

      if (currentSlide < 0) {
        currentSlide = totalSlides - 1
        const offset = -currentSlide * cardWidth
        carouselTrack.style.transition = 'none'
        carouselTrack.style.transform = `translateX(${offset}px)`
        setTimeout(() => {
          carouselTrack.style.transition = 'transform 0.5s ease-in-out'
        }, 50)
      }

      isAnimating = false
    }, 500)
  }

  function goToSlide(index) {
    if (isAnimating) return
    currentSlide = index
    updateCarousel()
  }

  function nextSlide() {
    if (isAnimating) return
    currentSlide++
    updateCarousel()
  }

  function prevSlide() {
    if (isAnimating) return
    currentSlide--
    updateCarousel()
  }

  // Add event listeners if buttons exist
  if (prevBtn) {
    prevBtn.addEventListener('click', prevSlide)
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', nextSlide)
  }

  // Auto slide
  let autoSlideInterval = setInterval(nextSlide, 5000)

  // Pause auto slide on hover
  if (carouselTrack) {
    carouselTrack.addEventListener('mouseenter', () => {
      clearInterval(autoSlideInterval)
    })

    carouselTrack.addEventListener('mouseleave', () => {
      autoSlideInterval = setInterval(nextSlide, 5000)
    })
  }

  // Handle window resize
  let resizeTimeout
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout)
    resizeTimeout = setTimeout(() => {
      slidesPerView = getSlidesPerView()
      updateCarousel()
    }, 250)
  })

  // Initialize
  createActivityCards()

  // Touch/swipe support for mobile
  let touchStartX = 0
  let touchEndX = 0

  if (carouselTrack) {
    carouselTrack.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX
    })

    carouselTrack.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX
      handleSwipe()
    })
  }

  function handleSwipe() {
    const swipeThreshold = 50
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide()
      } else {
        prevSlide()
      }
    }
  }
}

// Auto-initialize with retry mechanism
function tryInitCarousel() {
  if (document.querySelector('.activities-carousel-track')) {
    window.initActivitiesCarousel()
  } else {
    console.log('Activities carousel container not ready, retrying in 300ms...')
    setTimeout(tryInitCarousel, 300)
  }
}

// Start trying to initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', tryInitCarousel)
} else {
  tryInitCarousel()
}
