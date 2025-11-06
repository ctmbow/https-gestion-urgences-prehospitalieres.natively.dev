
# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the App
```bash
npm run dev
```

### 3. Open on Your Device
- **iOS**: Press `i`
- **Android**: Press `a`
- **Web**: Press `w`

## 📱 What You'll See

### Tab Navigation (5 Screens)
1. **Dashboard** - Overview of active ambulances and incidents
2. **Tracking** - Real-time patient locations with distance and ETA
3. **Patients** - Detailed patient records with vital signs
4. **Messages** - Communication interface
5. **Profile** - Personnel information

## 🎯 Key Features

### Patient Vital Signs (Expandable)
- **Consciousness Level**: Alert, Responsive, Confused, Unresponsive
- **Heart Rate**: BPM monitoring
- **Blood Pressure**: mmHg readings
- **Respiratory Rate**: Breaths per minute
- **Glycemic Level**: Blood glucose in mg/dL

### Real-time Tracking
- Distance to patient (km)
- Estimated Time of Arrival (minutes)
- Ambulance speed (km/h)
- GPS coordinates
- Navigation integration

## 🔌 Wallou Integration

The app comes with **mock data by default**. To use real Wallou data:

1. Create account at https://wallou.com
2. Get your API key
3. Set it in the app:
```typescript
import wallou from '@/services/wallou';
wallou.setApiKey('your-api-key-here');
```

## 📁 Project Structure

```
app/(tabs)/
├── (home)/index.tsx      # Dashboard
├── tracking.tsx          # Real-time tracking
├── patients.tsx          # Patient records
├── communication.tsx     # Messaging
└── profile.tsx          # Profile

services/
└── wallou.ts            # Wallou API

contexts/
└── PatientContext.tsx   # Data management

types/
└── patient.ts           # TypeScript types

utils/
└── locationUtils.ts     # Distance/ETA calculations
```

## 🎨 Customization

### Change Colors
Edit `styles/commonStyles.ts`:
```typescript
export const colors = {
  primary: '#2962ff',      // Change this
  error: '#f44336',        // And this
  // ... more colors
};
```

### Add New Patient Data
Edit `services/wallou.ts` in the `getMockPatients()` function.

## 🐛 Troubleshooting

### App won't start?
```bash
npm start -- --clear
```

### Dependencies issue?
```bash
rm -rf node_modules && npm install
```

### Need help?
Check `docs/` folder for detailed guides.

## 📚 Documentation

- `WALLOU_APP_README.md` - Full feature documentation
- `docs/WALLOU_INTEGRATION.md` - Wallou setup guide
- `docs/SETUP.md` - Detailed setup instructions

## ✨ Next Steps

1. Explore the app on your device
2. Try expanding patient cards to see vital signs
3. Check the tracking screen for real-time data
4. Review the code structure
5. Customize colors and data as needed

---

**Happy coding! 🎉**
