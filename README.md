# Assam Tourism Portal Redesign (G2C)

## What This Does
This repository contains a comprehensive UI/UX redesign proposal and high-fidelity prototype for the Government of Assam's official tourism portal (`assamtourism.gov.in`). It transforms the existing, non-functional portal into a modern Government-to-Citizen (G2C) digital service that allows domestic and foreign tourists to seamlessly search, filter, and book verified properties (hotels, resorts, and homestays) while adhering strictly to the **ePrastuti Standardised Website Framework**.

## Quick Start
You can run this project locally without any complex backend setup. It is built using pure HTML, CSS, and Vanilla JavaScript.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/assam-tourism-ux-redesign.git
   ```
2. **Open the project:**
   Simply open `index.html` in any modern web browser to view the interactive prototype.
3. **View the Full Report:**
   The detailed Business Process Re-engineering (BPR) and UX proposal is available in the `assam_tourism_ux_report.pdf` file.

## Project Structure
```text
assam-tourism-ux-redesign/
├── index.html                  # Homepage with cinematic hero & search widget
├── search.html                 # Destination and property search results
├── property.html               # Property details, galleries, and sticky booking widget
├── booking.html                # Multi-step checkout and payment gateway flow
├── dashboard.html              # Tourist dashboard (bookings, wishlist, profile)
├── owner-dashboard.html        # Property owner dashboard (analytics, calendar, management)
├── styles.css                  # Centralised ePrastuti-compliant design system
├── assam_tourism_ux_report.pdf # Complete DITEC/NIC consulting report
├── assam_tourism_ux_report.tex # LaTeX source code for the report
├── assets/                     # Icons, fonts, and local image assets
├── report_images/              # High-res UI comparisons used in the LaTeX report
└── reference_materials/        # Legacy PDFs, HTML, and previous analysis data
```

## Key Concepts
- **ePrastuti Compliance:** The project mandates strict adherence to the Government of Assam's web guidelines. This includes the top Government Identity Bar, WCAG 2.2 AA accessibility, scalable fonts (A-/A/A+), and bilingual support.
- **G2C Digital Booking System:** A completely simulated end-to-end booking flow from discovery to UPI payment confirmation, resolving the critical business failure of the legacy portal.
- **OTA-Class UI:** Benchmarked against leading platforms (Booking.com, MakeMyTrip) to provide an intuitive user experience with sticky widgets, live price breakdowns, and side-pane filtering.

## Common Tasks
- **Editing Styles:** Modify `styles.css`. All colors and spacing constraints are defined at the top using CSS variables (e.g., `--clr-primary`, `--gov-bar-bg`).
- **Deploying to GitHub Pages:** Push the repository to GitHub and enable GitHub Pages on the `main` branch targeting the root folder (`/`). Because it is a static site, it will host perfectly without configuration.
- **Modifying the Report:** If you need to tweak the internship report, edit `assam_tourism_ux_report.tex` and recompile using `pdflatex`.

## Troubleshooting
- **Broken Layout on Mobile?** Ensure you haven't removed the `<meta name="viewport">` tag in the HTML headers. The grid system uses `minmax()` to automatically stack on smaller devices.
- **Missing Images?** Confirm that you are referencing images from the `assets/` directory using relative paths (e.g., `src="assets/hero.jpg"`). Absolute local paths will break on GitHub Pages.
