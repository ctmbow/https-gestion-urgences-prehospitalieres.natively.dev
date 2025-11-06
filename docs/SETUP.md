
# Application Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open the app on your device:
   - iOS: Press `i` in the terminal
   - Android: Press `a` in the terminal
   - Web: Press `w` in the terminal

## Project Structure

```
app/
├── (tabs)/
│   ├── (home)/
│   │   ├── _layout.tsx
│   │   └── index.tsx          # Dashboard screen
│   ├── tracking.tsx            # Real-time tracking screen
│   ├── patients.tsx            # Patient records screen
│   ├── communication.tsx        # Messaging screen
│   ├── profile.tsx             # Personnel profile screen
│   └── _layout.tsx             # Tab navigation
├── _layout.tsx                 # Root layout with providers
├── modal.tsx
├── formsheet.tsx
└── transparent-modal.tsx

components/
├── FloatingTabBar.tsx
├── IconSymbol.tsx
├── IconCircle.tsx
├── ListItem.tsx
└── button.tsx

contexts/
├── PatientContext.tsx          # Patient data management
└── WidgetContext.tsx

services/
└── wallou.ts                   # Wallou API integration

types/
└── patient.ts                  # TypeScript interfaces

utils/
├── locationUtils.ts            # Distance/ETA calculations
└── errorLogger.ts

styles/
└── commonStyles.ts             # Color scheme and common styles
```

## Key Features

### 1. Patient Management
- View all patient records
- Expandable cards showing vital signs
- Real-time distance and ETA tracking

### 2. Real-time Tracking
- Live ambulance locations
- Distance calculations
- ETA estimates
- Speed monitoring

### 3. Vital Signs Monitoring
- Consciousness level
- Heart rate
- Blood pressure
- Respiratory rate
- Glycemic level

### 4. Communication
- Direct messaging
- Contact management

### 5. User Profile
- Personnel information
- Certifications

## Configuration

### Colors
Edit `styles/commonStyles.ts` to customize the color scheme:
```typescript
export const colors = {
  background: '#f9f9f9',
  text: '#212121',
  primary: '#2962ff',
  // ... more colors
};
```

### Wallou Integration
To enable Wallou integration:
1. Set your API key in the app
2. The app will automatically fetch patient data
3. Mock data is used as fallback

## Development

### Adding a New Screen
1. Create a new file in `app/(tabs)/`
2. Add it to the tab navigation in `app/(tabs)/_layout.tsx`
3. Use the `usePatients` hook to access patient data

### Using Patient Data
```typescript
import { usePatients } from '@/contexts/PatientContext';

export default function MyScreen() {
  const { patients, tracking, loading, error } = usePatients();
  // Use the data...
}
```

## Troubleshooting

### App won't start
- Clear cache: `npm start -- --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Wallou data not loading
- Check API key is set correctly
- Verify network connection
- Check browser console for errors

### Styling issues
- Clear Expo cache: `expo start -c`
- Restart the development server

## Building for Production

### iOS
```bash
npm run build:ios
```

### Android
```bash
npm run build:android
```

### Web
```bash
npm run build:web
```

## Support

For issues or questions:
1. Check the documentation in `docs/`
2. Review the code comments
3. Check Wallou API documentation
