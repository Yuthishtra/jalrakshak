# JalRakshak - Water Management Dashboard

## Overview

JalRakshak is a comprehensive IoT and AI-powered water management dashboard designed for farmers, households, and administrators in India. The application provides real-time monitoring of borewell sensors, tank status, smart motor control, rainwater harvesting (RWH) planning, and community water management features. Built as a React web application with a mobile-first design approach, it mimics the functionality of a React Native app while running in the browser.

The system addresses critical water scarcity challenges by providing intelligent monitoring, predictive analytics, and community-driven water conservation solutions. Users can track water levels, control irrigation motors, plan rainwater harvesting systems, and connect with water management engineers through a gamified interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript for type safety and modern development
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: React Router DOM v7 with role-based navigation and private routes
- **Styling**: Tailwind CSS v4 with custom color palette for water-themed UI
- **State Management**: React Context API for authentication and user state management
- **Component Structure**: Modular page-based architecture with reusable components

### UI/UX Design System
- **Design Approach**: Mobile-first responsive design mimicking React Native patterns
- **Color Scheme**: Water-themed palette with light blue background (#E6F7FF), primary blue (#0B5FA5), accent blue (#1E88E5), and status colors for success, warning, and danger states
- **Typography**: System default sans-serif fonts with bold headings
- **Icons**: Lucide React for consistent iconography throughout the application

### Data Visualization
- **Charts**: Recharts library for responsive data visualization including line charts, bar charts, and pie charts
- **Maps**: React Leaflet integration for geographic data display with satellite view and heatmap overlays
- **Real-time Updates**: Mock real-time data simulation for IoT sensor readings and motor status

### Authentication & Authorization
- **Authentication**: Context-based authentication system with role-based access control
- **User Roles**: Four distinct user types (farmer, household, admin, intermediator) with different dashboard access levels
- **Route Protection**: Private route wrapper component ensuring authenticated access to protected pages
- **Mock Authentication**: Development-ready authentication system using password123 for all demo accounts

### Application Features
- **IoT Integration**: Borewell sensor monitoring with depth, flow rate, and motor status tracking
- **AI Analytics**: Predictive analytics for water depletion risk assessment and conservation recommendations
- **Motor Control**: Remote motor control interface with scheduling capabilities
- **RWH Planner**: Interactive rainwater harvesting system design tool with cost estimation and subsidy calculation
- **Gamification**: Points-based reward system with badges, leaderboards, and redeemable coupons
- **Engineer Connect**: Service provider marketplace for water management professionals
- **Community Mapping**: Geographic visualization of village water status and community collaboration features
- **Authority Dashboard**: Administrative interface for policy makers and water authority officials

### Development Configuration
- **Path Aliases**: Configured TypeScript path mapping for clean imports (@/components, @/pages, etc.)
- **Development Server**: Vite dev server configured for Replit environment with host 0.0.0.0 and port 5000
- **PostCSS**: Automated CSS processing with Tailwind CSS and Autoprefixer
- **TypeScript**: Strict type checking with modern ES2020 target and React JSX transform

## External Dependencies

### Core Framework Dependencies
- **React & React DOM**: v19.1.1 - Latest React version for modern component development
- **React Router DOM**: v7.9.3 - Client-side routing with support for nested routes and navigation guards
- **TypeScript**: v5.9.2 - Static type checking and enhanced development experience
- **Vite**: v7.1.7 - Fast build tool and development server

### UI & Styling Libraries
- **Tailwind CSS**: v4.1.13 - Utility-first CSS framework for rapid UI development
- **Lucide React**: v0.544.0 - Modern icon library with consistent design
- **PostCSS & Autoprefixer**: CSS processing and vendor prefix automation

### Data Visualization & Mapping
- **Recharts**: v3.2.1 - Composable charting library built on React components
- **Leaflet**: v1.9.4 - Open-source JavaScript library for interactive maps
- **React Leaflet**: v5.0.0 - React components for Leaflet maps integration

### Utility Libraries
- **UUID**: v13.0.0 - Unique identifier generation for data entities
- **@types packages**: TypeScript definitions for enhanced development experience

### Planned Integrations (Currently Mocked)
- **MQTT/IoT Protocols**: For real-time sensor data communication
- **Firebase/Database**: For data persistence and real-time synchronization
- **Payment Gateways**: For subsidy processing and service payments
- **SMS/Email APIs**: For notifications and alerts
- **Weather APIs**: For rainfall data and predictions
- **Government Subsidy APIs**: For real-time subsidy scheme integration

The application is designed with clear separation of concerns, making it easy to replace mock data with real API integrations when moving to production. All external service calls are abstracted through dedicated utility functions and can be easily swapped with actual implementations.