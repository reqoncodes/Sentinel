# SENTINEL

**SENTINEL: A Scalable IoT-Based Smart Extension Node for Energy Monitoring and Automated Billing in Shared Residential Buildings**

## Overview

SENTINEL is an IoT-based smart extension node designed to improve electricity monitoring, billing transparency, and electrical safety in shared residential environments such as boarding houses, dormitories, and rental apartments.

The system enables individual energy monitoring, automated billing computation, overload protection, and dashboard-based visualization for both landlords and tenants.

## Features

* Real-time energy monitoring
* Automated billing computation
* Tenant and administrator dashboards
* Smart relay-based overload protection
* Activity logging
* User account management
* Watt limit configuration
* Responsive web interface
* Mobile-friendly dashboard
* Firebase integration
* Smart node monitoring

## Technology Stack

### Frontend

* Next.js 16
* React
* TypeScript
* Tailwind CSS
* Framer Motion

### Backend & Database

* Firebase Realtime Database / Firestore
* Firebase Authentication

### Hardware Components

* ESP32-WROOM-32
* PZEM-004T V3 Energy Meter
* SCT-013 Split-Core Current Transformer
* 1-Channel Relay Module
* OLED Display
* HLK-5M05 Power Supply

## System Architecture

The system follows a three-layer architecture:

1. Perception Layer

   * Energy sensing
   * Current monitoring
   * Load protection

2. Network Layer

   * Wi-Fi communication
   * Firebase synchronization

3. Application Layer

   * Admin Dashboard
   * Tenant Dashboard
   * Analytics and Reporting

## Installation

Clone the repository:

```bash
git clone https://github.com/reqoncodes/Sentinel.git
cd Sentinel
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

For mobile testing on the same network:

```bash
npm run dev -- --hostname 0.0.0.0
```

Open:

```text
http://localhost:3000
```

or

```text
http://YOUR_LOCAL_IP:3000
```

## Project Status

This project is currently under development as part of an undergraduate thesis project.

## Researchers

* Robbie Alan D. Abayan
* Christian Miguel A. Morales
* Calvin Oliver Cabili

## License

This repository is intended for academic and research purposes.
