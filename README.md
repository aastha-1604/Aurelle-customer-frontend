# Aurelle | RFID-Enabled Digital Jewellery Tray

## Overview

Aurelle is an intelligent jewellery retail solution that bridges the gap between physical jewellery displays and digital customer experiences. It leverages UHF RFID technology and digital twin architecture to create a real-time virtual representation of a physical jewellery tray.

The customer dashboard enables users to explore jewellery collections, view detailed product specifications, and remotely access available articles through an interactive digital interface.

## Key Features

- **Real-Time RFID Tracking:** Automatically reflects the placement and removal of jewellery articles.
- **Interactive Digital Twin:** Digitally represents a physical jewellery tray with 25 predefined article positions.
- **Product Exploration:** Displays jewellery type, metal, purity, gemstone and weight.
- **Live Inventory Synchronization:** Maintains synchronization between physical inventory and the customer dashboard.
- **Event Timestamp Tracking:** Records article placement, removal and return events.
- **Remote Accessibility:** Enables customers to explore available jewellery without physically visiting the store.
- **Stable Article Positioning:** Maintains consistent digital positions for registered jewellery articles.
- **Responsive User Interface:** Provides an intuitive and visually engaging browsing experience.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | CSS, SVG |
| Backend | Python, FastAPI |
| Hardware | UHF RFID Reader and Tags |
| Hardware Integration | C#, .NET Framework, ModuleTech SDK |
| Backend Deployment | Render |
| Domain Management | Hostinger |
| Version Control | Git, GitHub |

## System Architecture

**Physical Jewellery Tray → UHF RFID Reader → C# RFID Bridge → FastAPI Cloud Backend → Digital Twin Customer Dashboard**

The RFID reader continuously captures unique EPC identifiers from tagged jewellery articles. The C# bridge transmits these readings to the FastAPI backend, which processes inventory changes and RFID events. The frontend retrieves this information to maintain an updated digital representation of the physical tray.

## Business Value

Aurelle aims to modernize traditional jewellery retail by:

- Enhancing customer engagement through interactive product exploration.
- Reducing dependency on manual product information retrieval.
- Enabling remote discovery of available jewellery collections.
- Improving inventory visibility and operational transparency.
- Supporting the integration of physical and digital retail experiences.

## Getting Started

1. Clone the repository.
2. Install dependencies using `npm ci`.
3. Configure `VITE_API_URL` in the root `.env` file if a backend override is required.
4. Start the development server using `npm run dev`.
5. Access the customer tray at `/tray/TRAY_001`.

To generate a production build, run `npm run build`. The generated files are available in the `dist` directory.

Live inventory updates require an operational RFID reader, C# bridge and connected FastAPI backend.

## Future Scope

- Personalized jewellery recommendations.
- Enhanced spatial tracking through RFID-based localization.
- Multi-tray and multi-store inventory integration.
- Virtual jewellery try-on.
- Integration with customer preferences and retail intelligence systems.

---

**Aurelle — Connecting Physical Jewellery with Intelligent Digital Experiences.**
