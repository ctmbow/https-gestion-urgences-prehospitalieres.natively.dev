
# Configuration Guide

## Environment Setup

### Development Environment
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run on specific platform
npm run ios      # iOS Simulator
npm run android  # Android Emulator
npm run web      # Web Browser
```

## Application Configuration

### 1. Color Scheme
File: `styles/commonStyles.ts`

```typescript
export const colors = {
  background: '#f9f9f9',      // Main background
  text: '#212121',            // Primary text
  textSecondary: '#757575',   // Secondary text
  primary: '#2962ff',         // Primary action color
  secondary: '#64b5f6',       // Secondary color
  accent: '#ffab40',          // Accent highlights
  card: '#ffffff',            // Card backgrounds
  highlight: '#ffee58',       // Important info
  success: '#4caf50',         // Success states
  warning: '#ff9800',         // Warning states
  error: '#f44336',           // Error states
  grey: '#e0e0e0',            // Borders
};
```

### 2. Wallou API Configuration
File: `services/wallou.ts`

```typescript
// Set API key
import wallou from '@/services/wallou';
wallou.setApiKey('your-api-key-here');

// Or use mock data (default)
// No configuration needed - mock data is used automatically
```

### 3. Patient Data Structure
File: `types/patient.ts`

Define custom patient fields:
```typescript
export interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  ambulance: string;
  vitals: PatientVitals;
}
```

### 4. Location Calculations
File: `utils/locationUtils.ts`

Customize distance and ETA calculations:
```typescript
// Default speed for ETA calculation
const DEFAULT_SPEED = 50; // km/h

// Adjust in calculateETA function
export const calculateETA = (
  distanceKm: number,
  speedKmh: number = DEFAULT_SPEED
): number => {
  // Custom calculation logic
};
```

## Screen Configuration

### Dashboard (Home)
File: `app/(tabs)/(home)/index.tsx`

Customize:
- Ambulance status colors
- Incident severity levels
- Statistics display

### Tracking Screen
File: `app/(tabs)/tracking.tsx`

Customize:
- Tracking card layout
- Metric display
- Navigation integration

### Patients Screen
File: `app/(tabs)/patients.tsx`

Customize:
- Vital signs display
- Consciousness level colors
- Expandable card behavior

### Communication Screen
File: `app/(tabs)/communication.tsx`

Customize:
- Message format
- Contact list
- Chat interface

### Profile Screen
File: `app/(tabs)/profile.tsx`

Customize:
- Personnel information
- Certifications display
- Profile fields

## Navigation Configuration

### Tab Navigation
File: `app/(tabs)/_layout.tsx`

Add/remove tabs:
```typescript
const tabs: TabBarItem[] = [
  {
    name: '(home)',
    route: '/(tabs)/(home)/',
    icon: 'house.fill',
    label: 'Dashboard',
  },
  // Add more tabs here
];
```

### Root Layout
File: `app/_layout.tsx`

Configure:
- Theme (light/dark)
- Providers
- Global settings

## Data Management

### Patient Context
File: `contexts/PatientContext.tsx`

Usage:
```typescript
import { usePatients } from '@/contexts/PatientContext';

export default function MyComponent() {
  const { patients, tracking, loading, error } = usePatients();
  // Use data...
}
```

### Refresh Data
```typescript
const { refreshPatients, refreshTracking } = usePatients();

// Refresh on demand
await refreshPatients();
await refreshTracking();
```

## Styling

### Global Styles
File: `styles/commonStyles.ts`

```typescript
export const commonStyles = StyleSheet.create({
  wrapper: { /* ... */ },
  container: { /* ... */ },
  content: { /* ... */ },
  // Add more global styles
});
```

### Component Styles
Each component has its own StyleSheet:
```typescript
const styles = StyleSheet.create({
  container: { /* ... */ },
  // Component-specific styles
});
```

## Performance Optimization

### 1. Lazy Loading
Screens are lazy-loaded via Expo Router.

### 2. Memoization
Use React.memo for expensive components:
```typescript
export default React.memo(MyComponent);
```

### 3. List Optimization
Use FlatList for large lists:
```typescript
<FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={(item) => item.id}
  scrollEnabled={false}
/>
```

## Error Handling

### Network Errors
Handled in `services/wallou.ts`:
- Automatic fallback to mock data
- Error logging
- User notifications

### Component Errors
Use error boundaries:
```typescript
try {
  // Component logic
} catch (error) {
  console.log('Error:', error);
  // Handle error
}
```

## Debugging

### Console Logging
```typescript
console.log('Debug message:', data);
```

### React DevTools
Install React DevTools browser extension for debugging.

### Expo DevTools
Built-in debugging tools in Expo:
- Press `j` for debugger
- Press `r` to reload
- Press `m` to toggle menu

## Building for Production

### iOS Build
```bash
npm run build:ios
```

### Android Build
```bash
npm run build:android
```

### Web Build
```bash
npm run build:web
```

## Environment Variables

Create `.env` file:
```
WALLOU_API_KEY=your-api-key
WALLOU_API_URL=https://api.wallou.com
```

Access in code:
```typescript
const apiKey = process.env.WALLOU_API_KEY;
```

## Testing

### Unit Tests
```bash
npm test
```

### Integration Tests
Manual testing on device/simulator.

## Deployment

### Expo Go
```bash
npm run dev
```

### EAS Build
```bash
eas build
```

### App Store / Play Store
Follow Expo documentation for submission.

## Troubleshooting Configuration

### Issue: Colors not updating
- Clear cache: `npm start -- --clear`
- Restart development server

### Issue: Data not loading
- Check Wallou API key
- Verify network connection
- Check mock data in `services/wallou.ts`

### Issue: Navigation not working
- Verify tab configuration in `app/(tabs)/_layout.tsx`
- Check screen names match routes

## Best Practices

1. **Keep components small** - Max 500 lines per file
2. **Use TypeScript** - Define interfaces for all data
3. **Centralize styles** - Use `commonStyles.ts`
4. **Handle errors** - Always have fallbacks
5. **Test on device** - Simulator may behave differently
6. **Document changes** - Update docs when modifying config

---

For more help, check the documentation in `docs/` folder.
