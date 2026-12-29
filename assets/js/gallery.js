// assets/js/gallery.js
class Gallery {
  constructor() {
    this.galleryGrid = document.querySelector('.gallery-grid')
    this.filterButtons = document.querySelectorAll('.filter-btn')
    this.loadMoreBtn = document.getElementById('load-more')
    this.lightbox = document.getElementById('lightbox')
    this.lightboxImage = document.getElementById('lightbox-image')
    this.lightboxCaption = document.getElementById('lightbox-caption')
    this.closeLightbox = document.getElementById('close-lightbox')
    this.prevBtn = document.getElementById('prev-btn')
    this.nextBtn = document.getElementById('next-btn')

    this.currentFilter = 'all'
    this.currentPage = 1
    this.itemsPerPage = 12
    this.allImages = []
    this.currentImages = []
    this.currentIndex = 0

    this.init()
  }

  init() {
    this.createGalleryImages()
    this.allImages.sort((a, b) => new Date(b.date) - new Date(a.date))

    // Apply a gallery filter passed through the URL
    const requestedFilter = new URLSearchParams(window.location.search).get('filter')
    const matchingButton = Array.from(this.filterButtons).find(
      (btn) => btn.dataset.filter === requestedFilter,
    )

    if (matchingButton) {
      this.currentFilter = requestedFilter
      this.filterButtons.forEach((btn) => btn.classList.remove('active'))
      matchingButton.classList.add('active')
    }

    this.setupEventListeners()
    this.loadImages()
  }

  createGalleryImages() {
    this.allImages = [
      // education
      {
        id: 1,
        category: 'education',
        title: 'Chetana',
        date: '2025-03-15',
        url: 'assets/images/gallery/edu.jpg',
      },

      {
        id: 2,
        category: 'education',
        title: 'Nyasa school',
        date: '2026-07-10',
        url: 'assets/images/slider/School%20photo.jpg',
      },
      {
        id: 3,
        category: 'education',
        title: 'ART & CRAFT',
        date: '2024-02-28',
        url: 'assets/images/gallery/edu1.jpg',
      },
      {
        id: 4,
        category: 'education',
        title: 'Library Opening',
        date: '2024-02-10',
        url: 'assets/images/gallery/DSC5275.jpg',
      },
      {
        id: 5,
        category: 'education',
        title: 'Library',
        date: '2026-01-11',
        url: 'assets/images/landingPagePhotos/DSC_0343.JPG',
      },



      // healthcare

      {
        id: 5,
        category: 'healthcare',
        title: 'Winter Health Camp',
        date: '2025-12-16',
        url: 'assets/images/gallery/health.JPG',
      },
      {
        id: 6,
        category: 'healthcare',
        title: 'Sanjeevani Camp',
        date: '2026-01-11',
        url: 'assets/images/gallery/sanjeevani.JPG',
      },
      {
        id: 7,
        category: 'healthcare',
        title: 'Sanjeevani Camp',
        date: '2025-01-19',
        url: 'assets/images/sanjeevani/sanjeevani%202025%20(2).JPG',
      },
      {
        id: 8,
        category: 'healthcare',
        title: 'Sanjeevani Camp',
        date: '2024-01-19',
        url: 'assets/images/sanjeevani/sanjeevani12024.png',
      },
      {
        id: 9,
        category: 'healthcare',
        title: 'Sanjeevani Camp',
        date: '2025-01-19',
        url: 'assets/images/sanjeevani/sanjeevani12025.JPG',
      },
      {
        id: 10,
        category: 'healthcare',
        title: 'Sanjeevani Camp',
        date: '2024-01-19',
        url: 'assets/images/sanjeevani/sanjeevani2024.png',
      },


      // distribution - distribution drives
      {
        id: 11,
        category: 'distribution',
        title: 'Distribution',
        date: '2024-03-18',
        url: 'assets/images/gallery/dist.jpg',
      },

      // community - summer and winter camp

      {
        id: 12,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (9).jpg',
      },

      {
        id: 13,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (8).jpg',
      },

      {
        id: 14,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (6).jpg',
      },

      {
        id: 15,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (4).jpg',
      },

      {
        id: 16,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (3).jpg',
      },

      {
        id: 17,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (5).JPG',
      },

      {
        id: 18,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (7).jpg',
      },

      {
        id: 19,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (2).jpg',
      },

      {
        id: 20,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summercamp2026 (1).JPG',
      },

      {
        id: 21,
        category: 'community',
        title: 'Winter Camp',
        date: '2025-12-25',
        url: 'assets/images/gallery/wintercamp3.jpg',
      },
      {
        id: 22,
        category: 'community',
        title: 'Winter Camp',
        date: '2025-12-25',
        url: 'assets/images/gallery/wintercamp2.jpg',
      },
      {
        id: 23,
        category: 'community',
        title: 'Winter Camp',
        date: '2024-12-25',
        url: 'assets/images/gallery/winter2024.jpg',
      },



      // events - events 
      {
        id: 24,
        category: 'events',
        title: '26 January',
        date: '2024-01-26',
        url: 'assets/images/gallery/15aug.JPG',
      },
      {
        id: 25,
        category: 'events',
        title: '26 January',
        date: '2024-01-26',
        url: 'assets/images/gallery/15aug1.JPG',
      },
      {
        id: 26,
        category: 'events',
        title: '26 January',
        date: '2024-01-26',
        url: 'assets/images/gallery/15aug2.JPG',
      },
      {
        id: 27,
        category: 'events',
        title: 'Nyasa Kids Birthday',
        date: '2026-04-12',
        url: 'assets/images/gallery/birthday2.jpg',
      },
      {
        id: 28,
        category: 'events',
        title: 'Nyasa Kids Birthday',
        date: '2026-04-12',
        url: 'assets/images/gallery/birthday.JPG',
      },
      {
        id: 29,
        category: 'events',
        title: 'Nyasa Kids Birthday',
        date: '2026-04-12',
        url: 'assets/images/gallery/birthday (1).jpg',
      },
      {
        id: 30,
        category: 'events',
        title: 'Nyasa Kids Birthday',
        date: '2026-04-12',
        url: 'assets/images/gallery/birthday (2).jpg',
      },
      {
        id: 31,
        category: 'events',
        title: 'Nyasa Kids Birthday',
        date: '2026-04-12',
        url: 'assets/images/gallery/birthday (3).jpg',
      },
      {
        id: 32,
        category: 'events',
        title: 'Nyasa Kids Birthday',
        date: '2026-04-12',
        url: 'assets/images/gallery/birthday (4).jpg',
      },






      // festivals 
      {
        id: 33,
        category: 'festivals',
        title: 'Holi',
        date: '2026-03-14',
        url: 'assets/images/gallery/holi1.jpg',
      },
      {
        id: 34,
        category: 'festivals',
        title: 'Holi',
        date: '2026-03-14',
        url: 'assets/images/gallery/holi2.jpg',
      },
      {
        id: 35,
        category: 'festivals',
        title: 'Vasant Panchami',
        date: '2026-01-23',
        url: 'assets/images/gallery/Vasant_panchami_2026%20(1).jpeg',
      },
      {
        id: 36,
        category: 'festivals',
        title: 'Diwali',
        date: '2025-10-21',
        url: 'assets/images/gallery/diwali.JPG',
      },
      {
        id: 37,
        category: 'festivals',
        title: 'Diwali',
        date: '2025-10-21',
        url: 'assets/images/gallery/diwali1.JPG',
      },
      {
        id: 38,
        category: 'festivals',
        title: 'Diwali',
        date: '2025-10-21',
        url: 'assets/images/gallery/diwali2.JPG',
      },


      // otherActivities
      {
        id: 39,
        category: 'otherActivities',
        title: 'Ganesh Chaturthi event',
        date: '2025-09-05',
        url: 'assets/images/gallery/ganeshchaturthi.JPG',
      },
      {
        id: 40,
        category: 'otherActivities',
        title: 'Ganesh Chaturthi event',
        date: '2025-09-05',
        url: 'assets/images/other/ganesh.jpg',
      },
      {
        id: 42,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-12-12',
        url: 'assets/images/gallery/dd_bl_company_12_dec%20(1).JPG',
      },
      {
        id: 43,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-12-12',
        url: 'assets/images/gallery/dd_bl_company_12_dec%20(2).JPG',
      },
      {
        id: 44,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-12-12',
        url: 'assets/images/gallery/dd_bl_company_12_dec%20(3).JPG',
      },
      {
        id: 45,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-12-12',
        url: 'assets/images/gallery/dd_bl_company_12_dec%20(4).JPG',
      },
      {
        id: 46,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-06-18',
        url: 'assets/images/gallery/dd_bl_company_18_june%20(1).JPG',
      },
      {
        id: 47,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-06-18',
        url: 'assets/images/gallery/dd_bl_company_18_june%20(2).JPG',
      },
      {
        id: 48,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-06-18',
        url: 'assets/images/gallery/dd_bl_company_18_june%20(3).JPG',
      },
      {
        id: 49,
        category: 'distribution',
        title: 'Outcampus Distribution Drive',
        date: '2025-06-18',
        url: 'assets/images/gallery/dd_bl_company_18_june%20(4).JPG',
      },
      {
        id: 50,
        category: 'distribution',
        title: 'In-Campus Distribution Drive',
        date: '2025-05-31',
        url: 'assets/images/gallery/in_campus_dd_31_may%20(1).jpg',
      },
      {
        id: 51,
        category: 'distribution',
        title: 'In-Campus Distribution Drive',
        date: '2025-05-31',
        url: 'assets/images/gallery/in_campus_dd_31_may%20(2).jpg',
      },
      {
        id: 52,
        category: 'distribution',
        title: 'In-Campus Distribution Drive',
        date: '2025-05-31',
        url: 'assets/images/gallery/in_campus_dd_31_may%20(3).jpg',
      },
      {
        id: 53,
        category: 'distribution',
        title: 'In-Campus Distribution Drive',
        date: '2025-05-31',
        url: 'assets/images/gallery/in_campus_dd_31_may%20(4).jpg',
      },
      {
        id: 54,
        category: 'distribution',
        title: 'In-Campus Distribution Drive',
        date: '2025-05-31',
        url: 'assets/images/gallery/in_campus_dd_31_may%20(5).jpg',
      },
      {
        id: 55,
        category: 'distribution',
        title: 'Stavya Colony Distribution Drive',
        date: '2025-07-20',
        url: 'assets/images/gallery/stavya_colony_dd_20_july%20(1).jpg',
      },
      {
        id: 56,
        category: 'distribution',
        title: 'Stavya Colony Distribution Drive',
        date: '2025-07-20',
        url: 'assets/images/gallery/stavya_colony_dd_20_july%20(2).jpg',
      },
      {
        id: 57,
        category: 'festivals',
        title: 'Onam Celebration 2025',
        date: '2025-09-05',
        url: 'assets/images/gallery/Onam_celebration_2025%20(1).JPG',
      },
      {
        id: 58,
        category: 'festivals',
        title: 'Onam Celebration 2025',
        date: '2025-09-05',
        url: 'assets/images/gallery/Onam_celebration_2025%20(2).JPG',
      },
      {
        id: 59,
        category: 'festivals',
        title: 'Onam Celebration 2025',
        date: '2025-09-05',
        url: 'assets/images/gallery/Onam_celebration_2025%20(3).JPG',
      },
      {
        id: 60,
        category: 'festivals',
        title: 'Ganesh Chaturthi',
        date: '2025-08-27',
        url: 'assets/images/gallery/ganeshchaturthi.JPG',
      },
      {
        id: 61,
        category: 'festivals',
        title: 'Ganesh Chaturthi 2025',
        date: '2025-08-27',
        url: 'assets/images/gallery/Ganesh_chaturthi_2025%20(1).JPG',
      },
      {
        id: 62,
        category: 'festivals',
        title: 'Ganesh Chaturthi 2025',
        date: '2025-08-27',
        url: 'assets/images/gallery/Ganesh_chaturthi_2025%20(2).JPG',
      },
      {
        id: 63,
        category: 'festivals',
        title: 'Ganesh Chaturthi 2025',
        date: '2025-08-27',
        url: 'assets/images/gallery/Ganesh_chaturthi_2025%20(3).JPG',
      },
      {
        id: 64,
        category: 'festivals',
        title: 'Ganesh Chaturthi 2025',
        date: '2025-08-27',
        url: 'assets/images/gallery/Ganesh_chaturthi_2025%20(4).JPG',
      },
      {
        id: 65,
        category: 'festivals',
        title: 'Ganesh Chaturthi 2025',
        date: '2025-08-27',
        url: 'assets/images/gallery/Ganesh_chaturthi_2025%20(5).JPG',
      },
      {
        id: 66,
        category: 'education',
        title: 'Akanksha 3.0',
        date: '2025-01-20',
        url: 'assets/images/akanksha/Akanksha%203%20(1).jpeg',
      },
      {
        id: 67,
        category: 'education',
        title: 'Akanksha 3.0',
        date: '2025-02-26',
        url: 'assets/images/akanksha/Akanksha%203%20(1).jpg',
      },
      {
        id: 68,
        category: 'education',
        title: 'Akanksha 3.0',
        date: '2025-03-18',
        url: 'assets/images/akanksha/Akanksha%203%20(2).jpg',
      },
      {
        id: 69,
        category: 'education',
        title: 'Akanksha 3.0',
        date: '2025-04-10',
        url: 'assets/images/akanksha/Akanksha%203%20(3).jpg',
      },
      {
        id: 70,
        category: 'otherActivities',
        title: 'Science City Visit',
        date: '2025-12-12',
        url: 'assets/images/gallery/Science_city_visit_12_dec%20(1).jpg',
      },
      {
        id: 71,
        category: 'otherActivities',
        title: 'Science City Visit',
        date: '2025-12-12',
        url: 'assets/images/gallery/Science_city_visit_12_dec%20(2).jpg',
      },
      {
        id: 72,
        category: 'otherActivities',
        title: 'Science City Visit',
        date: '2025-12-12',
        url: 'assets/images/gallery/Science_city_visit_12_dec%20(3).jpg',
      },
      {
        id: 73,
        category: 'otherActivities',
        title: 'Science City Visit',
        date: '2025-12-12',
        url: 'assets/images/gallery/Science_city_visit_12_dec%20(4).jpg',
      },
      {
        id: 74,
        category: 'otherActivities',
        title: 'Science City Visit',
        date: '2025-12-12',
        url: 'assets/images/gallery/Science_city_visit_12_dec%20(5).jpg',
      },
      {
        id: 75,
        category: 'otherActivities',
        title: 'Science City Visit',
        date: '2025-12-12',
        url: 'assets/images/gallery/Science_city_visit_12_dec%20(6).jpg',
      },

      // June 2026 onwards
      {
        id: 76,
        category: 'education',
        title: 'Nyasa School',
        date: '2026-07-31',
        url: 'assets/images/gallery/nyasa_school_2026_1.jpg',
      },
      {
        id: 77,
        category: 'education',
        title: 'Nyasa School',
        date: '2026-08-25',
        url: 'assets/images/gallery/nyasa_school_2026_2.jpg',
      },
      {
        id: 78,
        category: 'education',
        title: 'Nyasa School',
        date: '2026-08-29',
        url: 'assets/images/gallery/nyasa_school_2026_3.jpg',
      },
      {
        id: 79,
        category: 'education',
        title: 'Nyasa School',
        date: '2026-09-28',
        url: 'assets/images/gallery/nyasa_school_2026_4.jpg',
      },
      {
        id: 80,
        category: 'education',
        title: 'Nyasa School',
        date: '2026-09-29',
        url: 'assets/images/gallery/nyasa_school_2026_5.jpg',
      },
      {
        id: 81,
        category: 'education',
        title: 'Nyasa School',
        date: '2026-10-01',
        url: 'assets/images/gallery/nyasa_school_2026_6.jpg',
      },
      {
        id: 82,
        category: 'education',
        title: 'Teach for India',
        date: '2026-10-18',
        url: 'assets/images/gallery/teach_for_india_2026.jpg',
      },
      {
        id: 83,
        category: 'distribution',
        title: 'Diwali Sweet Distribution',
        date: '2026-11-06',
        url: 'assets/images/gallery/diwali_sweet_distribution_2026_1.jpg',
      },
      {
        id: 84,
        category: 'distribution',
        title: 'Diwali Sweet Distribution',
        date: '2026-11-06',
        url: 'assets/images/gallery/diwali_sweet_distribution_2026_2.jpg',
      },
      {
        id: 85,
        category: 'distribution',
        title: 'Diwali Sweet Distribution',
        date: '2026-11-06',
        url: 'assets/images/gallery/diwali_sweet_distribution_2026_3.jpg',
      },
      {
        id: 86,
        category: 'events',
        title: 'Nyasa X CCL',
        date: '2026-09-26',
        url: 'assets/images/gallery/nyasa_x_ccl_2026.jpg',
      },
      {
        id: 87,
        category: 'festivals',
        title: 'Onam Celebration',
        date: '2026-08-29',
        url: 'assets/images/gallery/onam_2026_1.jpg',
      },
      {
        id: 88,
        category: 'festivals',
        title: 'Onam Celebration',
        date: '2026-08-29',
        url: 'assets/images/gallery/onam_2026_2.jpg',
      },
      {
        id: 89,
        category: 'festivals',
        title: 'Rakshabandhan Celebration',
        date: '2026-08-29',
        url: 'assets/images/gallery/rakshabandhan_2026_1.jpg',
      },
      {
        id: 90,
        category: 'festivals',
        title: 'Rakshabandhan Celebration',
        date: '2026-08-29',
        url: 'assets/images/gallery/rakshabandhan_2026_2.jpg',
      },
      {
        id: 91,
        category: 'festivals',
        title: 'Rakshabandhan Celebration',
        date: '2026-08-29',
        url: 'assets/images/gallery/rakshabandhan_2026_3.jpg',
      },
      {
        id: 92,
        category: 'festivals',
        title: 'Rakshabandhan Celebration',
        date: '2026-08-29',
        url: 'assets/images/gallery/rakshabandhan_2026_4.jpg',
      },
      {
        id: 93,
        category: 'otherActivities',
        title: 'Sabarmati Cleaning Drive',
        date: '2026-06-04',
        url: 'assets/images/gallery/sabarmati_cleaning_drive_2026_1.jpg',
      },
      {
        id: 94,
        category: 'otherActivities',
        title: 'Sabarmati Cleaning Drive',
        date: '2026-06-04',
        url: 'assets/images/gallery/sabarmati_cleaning_drive_2026_2.jpg',
      },
      {
        id: 95,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-06',
        url: 'assets/images/gallery/summer_camp_2026_1.jpg',
      },
      {
        id: 96,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-06',
        url: 'assets/images/gallery/summer_camp_2026_2.jpg',
      },
      {
        id: 97,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-06',
        url: 'assets/images/gallery/summer_camp_2026_3.jpg',
      },
      {
        id: 98,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-06',
        url: 'assets/images/gallery/summer_camp_2026_4.jpg',
      },
      {
        id: 99,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-07',
        url: 'assets/images/gallery/summer_camp_2026_5.jpg',
      },
      {
        id: 100,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-07',
        url: 'assets/images/gallery/summer_camp_2026_6.jpg',
      },
      {
        id: 101,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-07',
        url: 'assets/images/gallery/summer_camp_2026_7.jpg',
      },
      {
        id: 102,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-07',
        url: 'assets/images/gallery/summer_camp_2026_8.jpg',
      },
      {
        id: 103,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-07',
        url: 'assets/images/gallery/summer_camp_2026_9.jpg',
      },
      {
        id: 104,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-08',
        url: 'assets/images/gallery/summer_camp_2026_10.jpg',
      },
      {
        id: 105,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-08',
        url: 'assets/images/gallery/summer_camp_2026_11.jpg',
      },
      {
        id: 106,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-08',
        url: 'assets/images/gallery/summer_camp_2026_12.jpg',
      },
      {
        id: 107,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-09',
        url: 'assets/images/gallery/summer_camp_2026_13.jpg',
      },
      {
        id: 108,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-10',
        url: 'assets/images/gallery/summer_camp_2026_14.jpg',
      },
      {
        id: 109,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-10',
        url: 'assets/images/gallery/summer_camp_2026_15.jpg',
      },
      {
        id: 110,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-11',
        url: 'assets/images/gallery/summer_camp_2026_16.jpg',
      },
      {
        id: 111,
        category: 'community',
        title: 'Summer Camp',
        date: '2026-07-12',
        url: 'assets/images/gallery/summer_camp_2026_17.jpg',
      },
      {
        id: 112,
        category: 'festivals',
        title: 'Diwali Celebration',
        date: '2026-11-08',
        url: 'assets/images/gallery/diwali_2026_1.jpg',
      },
      {
        id: 113,
        category: 'festivals',
        title: 'Diwali Celebration',
        date: '2026-11-08',
        url: 'assets/images/gallery/diwali_2026_2.jpg',
      },
      {
        id: 114,
        category: 'festivals',
        title: 'Diwali Celebration',
        date: '2026-11-08',
        url: 'assets/images/gallery/diwali_2026_3.jpg',
      },
      {
        id: 115,
        category: 'festivals',
        title: 'Diwali Celebration',
        date: '2026-11-08',
        url: 'assets/images/gallery/diwali_2026_4.jpg',
      },
      {
        id: 116,
        category: 'festivals',
        title: 'Diwali Celebration',
        date: '2026-11-08',
        url: 'assets/images/gallery/diwali_2026_5.jpg',
      },



      // More images for pagination
      // {
      //   id: 16,
      //   category: 'education',
      //   title: 'Science Fair',
      //   date: '2024-01-05',
      //   url: 'assets/images/gallery/',
      // },
      // {
      //   id: 17,
      //   category: 'healthcare',
      //   title: 'Eye Checkup Camp',
      //   date: '2023-12-20',
      //   url: 'assets/images/gallery/',
      // },
    ]
  }

  setupEventListeners() {
    // Filter buttons
    this.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => this.handleFilterClick(btn))
    })

    // Load more button
    if (this.loadMoreBtn) {
      this.loadMoreBtn.addEventListener('click', () => this.loadMoreImages())
    }

    // Lightbox controls
    if (this.closeLightbox) {
      this.closeLightbox.addEventListener('click', () =>
        this.closeLightboxModal(),
      )
    }

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.showPrevImage())
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.showNextImage())
    }

    // Close lightbox on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeLightboxModal()
      } else if (e.key === 'ArrowLeft') {
        this.showPrevImage()
      } else if (e.key === 'ArrowRight') {
        this.showNextImage()
      }
    })

    // Close lightbox on background click
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        this.closeLightboxModal()
      }
    })
  }

  handleFilterClick(button) {
    // Update active button
    this.filterButtons.forEach((btn) => btn.classList.remove('active'))
    button.classList.add('active')

    // Update filter
    this.currentFilter = button.dataset.filter
    this.currentPage = 1

    // Clear grid and load filtered images
    this.galleryGrid.innerHTML = ''
    this.loadImages()
  }

  loadImages() {
    // Filter images based on current filter
    let filteredImages = this.allImages
    if (this.currentFilter !== 'all') {
      filteredImages = this.allImages.filter(
        (img) => img.category === this.currentFilter,
      )
    }

    // Calculate start and end indices for current page
    const startIndex = (this.currentPage - 1) * this.itemsPerPage
    const endIndex = startIndex + this.itemsPerPage
    const pageImages = filteredImages.slice(startIndex, endIndex)

    // Update current images for lightbox
    this.currentImages = filteredImages

    // Check if we have more images to load
    const hasMoreImages = endIndex < filteredImages.length
    this.loadMoreBtn.style.display = hasMoreImages ? 'block' : 'none'

    // Create gallery items
    pageImages.forEach((image, index) => {
      const galleryItem = this.createGalleryItem(image, startIndex + index)
      this.galleryGrid.appendChild(galleryItem)
    })

    // Lazy load images
    this.lazyLoadImages()
  }

  createGalleryItem(image, globalIndex) {
    const item = document.createElement('div')
    item.className = 'gallery-item'
    item.dataset.category = image.category
    item.dataset.index = globalIndex

    const formattedDate = new Date(image.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })

    item.innerHTML = `
            <img src="${image.url}" alt="${image.title}" class="gallery-image" loading="lazy">
            <div class="gallery-overlay">
                <span class="gallery-category">${image.category.charAt(0).toUpperCase() + image.category.slice(1)}</span>
                <h4 class="gallery-title">${image.title}</h4>
                <span class="gallery-date">${formattedDate}</span>
            </div>
        `

    // Add click event for lightbox
    item.addEventListener('click', () => this.openLightbox(globalIndex))

    return item
  }

  lazyLoadImages() {
    const images = this.galleryGrid.querySelectorAll('.gallery-image')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target
          img.src = img.src
          observer.unobserve(img)
        }
      })
    })

    images.forEach((img) => observer.observe(img))
  }

  loadMoreImages() {
    this.currentPage++
    this.loadImages()
  }

  openLightbox(index) {
    this.currentIndex = parseInt(index)
    this.updateLightbox()
    this.lightbox.classList.add('active')
    document.body.style.overflow = 'hidden'
  }

  closeLightboxModal() {
    this.lightbox.classList.remove('active')
    document.body.style.overflow = 'auto'
  }

  showPrevImage() {
    if (this.currentIndex > 0) {
      this.currentIndex--
      this.updateLightbox()
    }
  }

  showNextImage() {
    if (this.currentIndex < this.currentImages.length - 1) {
      this.currentIndex++
      this.updateLightbox()
    }
  }

  updateLightbox() {
    const image = this.currentImages[this.currentIndex]

    if (!image) return

    this.lightboxImage.src = image.url
    this.lightboxImage.alt = image.title

    const formattedDate = new Date(image.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

    this.lightboxCaption.innerHTML = `
            <h3>${image.title}</h3>
            <p>${formattedDate} • ${image.category.charAt(0).toUpperCase() + image.category.slice(1)}</p>
        `
  }
}

// Initialize gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new Gallery()
})
