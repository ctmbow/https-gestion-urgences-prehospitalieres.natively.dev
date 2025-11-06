
# Wallou Integration Guide

## Overview

This application integrates with the Wallou platform to provide real-time patient tracking and vital signs monitoring for pre-hospital medical management.

## Features

### 1. Patient Records with Vital Signs
- **Consciousness Level**: Alert, Responsive, Confused, or Unresponsive
- **Hemodynamic Status**: Heart rate and blood pressure monitoring
- **Respiratory Status**: Respiratory rate tracking
- **Glycemic Level**: Blood glucose monitoring

### 2. Real-time Tracking
- **Distance Calculation**: Real-time distance from ambulance to patient
- **ETA Calculation**: Estimated time of arrival based on current speed
- **Location Coordinates**: GPS coordinates for precise positioning
- **Speed Monitoring**: Current ambulance speed

### 3. Patient Priority System
- **Critical**: Red indicator - immediate intervention required
- **High**: Orange indicator - urgent attention needed
- **Medium**: Yellow indicator - standard priority
- **Low**: Gray indicator - routine care

## Architecture

### Services
- **WallouService** (`services/wallou.ts`): Handles API communication with Wallou platform
- **PatientContext** (`contexts/PatientContext.tsx`): Global state management for patient data

### Types
- **Patient**: Complete patient information with vital signs
- **PatientTracking**: Real-time tracking data for ambulances
- **PatientVitals**: Vital signs data structure

### Utilities
- **locationUtils.ts**: Distance and ETA calculations using Haversine formula

## Setup

### 1. Enable Wallou Integration
To use the Wallou integration, you need to:
1. Create a Wallou account at https://wallou.com
2. Generate an API key from your Wallou dashboard
3. Set the API key in the app:

```typescript
import wallou from '@/services/wallou';
wallou.setApiKey('your-api-key-here');
```

### 2. Mock Data
If you don't have a Wallou account yet, the app uses mock data by default. This allows you to test all features without backend setup.

## Screens

### Dashboard (Home)
- Overview of active ambulances
- Recent incidents
- Quick statistics

### Tracking
- Real-time location of all ambulances
- Distance and ETA for each patient
- Expandable cards with detailed information
- Navigation integration

### Patients
- Detailed patient records
- Expandable vital signs display
- Consciousness level indicator
- Hemodynamic, respiratory, and glycemic data

### Communication
- Direct messaging with medical personnel
- Contact management

### Profile
- Personnel information
- Certifications and qualifications

## Data Flow

1. **App Initialization**: PatientProvider fetches initial data from Wallou
2. **Real-time Updates**: Data can be refreshed manually or on intervals
3. **Context Distribution**: Patient data is available to all screens via usePatients hook
4. **Display**: Each screen formats and displays data according to its purpose

## API Endpoints (Wallou)

- `GET /patients` - Fetch all patient records
- `GET /tracking` - Fetch real-time tracking data

## Customization

### Adding New Vital Signs
1. Update `PatientVitals` interface in `types/patient.ts`
2. Add new fields to mock data in `services/wallou.ts`
3. Update UI components to display new data

### Modifying Priority Colors
Edit the `getPriorityColor` function in any screen component to customize colors.

### Changing Distance/ETA Calculations
Modify `locationUtils.ts` to adjust calculation algorithms.

## Error Handling

The app includes fallback mechanisms:
- If Wallou API is unavailable, mock data is used
- Network errors are logged and displayed to users
- Loading states prevent UI inconsistencies

## Future Enhancements

- Real-time WebSocket updates for live tracking
- Push notifications for critical alerts
- Integration with hospital systems
- Advanced analytics and reporting
- Multi-language support
