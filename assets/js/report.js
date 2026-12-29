
// assets/js/report.js
class ReportsPage {
  constructor() {
    this.reportsContainer = document.getElementById('reportsContainer')
    this.yearFilter = document.getElementById('yearFilter')
    this.categoryFilter = document.getElementById('categoryFilter')

    this.allReports = []

    this.init()
  }

  init() {
    this.loadReports()
    this.setupFilters()
  }

  loadReports() {
    this.allReports = [
      {
        title: 'Mid-Term Report AY 2026–27',
        description: 'Half-yearly report documenting Nyasa’s initiatives and activities during AY 2026–27.',
        category: 'half-yearly',
        year: '2026',
        pdfUrl: 'assets/reports/Mid_Term_Report_2026-27.pdf',
      },
      {
        title: 'Annual Report AY 2025–26',
        description: 'Annual report documenting Nyasa’s work during AY 2025–26.',
        category: 'annual',
        year: '2025',
        pdfUrl: 'assets/reports/Nyasa Annual Report_AY 2025-26.pdf',
      },
      {
        title: 'Annual Report 2024–25',
        description: 'Annual report documenting Nyasa’s work during AY 2024–25.',
        category: 'annual',
        year: '2024',
        pdfUrl: 'assets/reports/Nyasa Annual Report 2024-25.pdf',
      },
      {
        title: 'Annual Report 2023–24',
        description: 'Annual report documenting Nyasa’s work during AY 2023–24.',
        category: 'annual',
        year: '2023',
        pdfUrl: 'assets/reports/Nyasa Annual Report 2023-24.pdf',
      },
      {
        title: 'Annual Report 2022–23',
        description: 'Annual report documenting Nyasa’s work during AY 2022–23.',
        category: 'annual',
        year: '2022',
        pdfUrl: 'assets/reports/Nyasa Annual Report 2022-23.pdf',
      },
      {
        title: 'Annual Report 2021–22',
        description: 'Annual report documenting Nyasa’s work during AY 2021–22.',
        category: 'annual',
        year: '2021',
        pdfUrl: 'assets/reports/Nyasa Annual Report 2021-22.pdf',
      },
      {
        title: 'Annual Report 2020–21',
        description: 'Annual report documenting Nyasa’s work during AY 2020–21.',
        category: 'annual',
        year: '2020',
        pdfUrl: 'assets/reports/Nyasa Annual Report 2020-21.pdf',
      },
    ]

    this.displayReports(this.allReports)
  }

  setupFilters() {
    if (this.yearFilter) {
      this.yearFilter.addEventListener('change', () => {
        this.filterReports()
      })
    }

    if (this.categoryFilter) {
      this.categoryFilter.addEventListener('change', () => {
        this.filterReports()
      })
    }
  }

  filterReports() {
    const year = this.yearFilter ? this.yearFilter.value : 'all'
    const category = this.categoryFilter ? this.categoryFilter.value : 'all'

    let filteredReports = this.allReports

    if (year !== 'all') {
      filteredReports = filteredReports.filter(
        (report) => report.year === year,
      )
    }

    if (category !== 'all') {
      filteredReports = filteredReports.filter(
        (report) => report.category === category,
      )
    }

    this.displayReports(filteredReports)
  }

  displayReports(reports) {
    if (!this.reportsContainer) return

    if (reports.length === 0) {
      this.reportsContainer.innerHTML = `
        <div class="no-results">
          <h3>No reports found</h3>
          <p>Try adjusting your filters to find what you're looking for.</p>
        </div>
      `
      return
    }

    this.reportsContainer.innerHTML = reports
      .map(
        (report) => `
          <div class="report-card">
            <div class="report-icon">
              <i class="fas fa-file-pdf"></i>
            </div>
            <h3 class="report-title">${report.title}</h3>
            <p class="report-details">${report.description}</p>
            <a href="${report.pdfUrl}" class="report-download" target="_blank" rel="noopener noreferrer">
              <i class="fas fa-download"></i>
              Download PDF
            </a>
          </div>
        `,
      )
      .join('')
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new ReportsPage()
})
