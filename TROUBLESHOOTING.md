
# Troubleshooting Guide

## Common Issues and Solutions

### 1. App Won't Start

#### Issue: "Cannot find module" error
**Solution:**
```bash
# Clear cache and reinstall
npm start -- --clear
rm -rf node_modules
npm install
```

#### Issue: "Metro bundler error"
**Solution:**
```bash
# Kill all processes and restart
npm start -- --clear

# Or manually kill and restart
pkill -f "expo"
npm run dev
```

#### Issue: "Babel compilation error"
**Solution:**
```bash
# Clear Babel cache
rm -rf .babel-cache
npm start -- --clear
```

### 2. Data Not Loading

#### Issue: Patients list is empty
**Solution:**
1. Check if PatientProvider is wrapping the app in `app/_layout.tsx`
2. Verify mock data exists in `services/wallou.ts`
3. Check browser console for errors
4. Try refreshing the app

#### Issue: Tracking data not showing
**Solution:**
1. Verify `usePatients()` hook is called in tracking screen
2. Check if tracking data is being fetched
3. Verify mock tracking data in `services/wallou.ts`
4. Check for TypeScript errors

#### Issue: Wallou API not responding
**Solution:**
1. Verify API key is set correctly
2. Check network connection
3. Verify API endpoint is correct
4. Check Wallou API status
5. App will fallback to mock data automatically

### 3. Navigation Issues

#### Issue: Tab navigation not working
**Solution:**
1. Verify tab configuration in `app/(tabs)/_layout.tsx`
2. Check screen names match routes
3. Verify all screens are exported correctly
4. Clear cache: `npm start -- --clear`

#### Issue: Can't navigate to tracking screen
**Solution:**
1. Verify tracking.tsx exists in `app/(tabs)/`
2. Check tab configuration includes tracking
3. Verify screen name is "tracking"
4. Restart development server

#### Issue: Back button not working
**Solution:**
1. Check if using Expo Router correctly
2. Verify navigation stack is set up
3. Check for custom back button implementation
4. Test on physical device

### 4. Styling Issues

#### Issue: Colors not applying
**Solution:**
```bash
# Clear cache
npm start -- --clear

# Or manually clear
rm -rf .expo
npm start
```

#### Issue: Layout looks wrong
**Solution:**
1. Check StyleSheet definitions
2. Verify flex properties
3. Check for conflicting styles
4. Test on different screen sizes

#### Issue: Text is too small/large
**Solution:**
1. Adjust fontSize in styles
2. Check for platform-specific styles
3. Verify font is loaded correctly
4. Test on different devices

### 5. Performance Issues

#### Issue: App is slow
**Solution:**
1. Check for unnecessary re-renders
2. Use React.memo for expensive components
3. Optimize list rendering with FlatList
4. Check for memory leaks
5. Profile with React DevTools

#### Issue: Scrolling is laggy
**Solution:**
1. Use FlatList instead of ScrollView for long lists
2. Optimize renderItem function
3. Remove unnecessary animations
4. Check for heavy computations in render

#### Issue: App crashes on large data
**Solution:**
1. Implement pagination
2. Use FlatList with virtualization
3. Optimize data structure
4. Reduce data size

### 6. TypeScript Errors

#### Issue: "Type 'X' is not assignable to type 'Y'"
**Solution:**
1. Check interface definitions
2. Verify data types match
3. Use type assertions if needed
4. Check for null/undefined values

#### Issue: "Cannot find name 'X'"
**Solution:**
1. Verify import statement
2. Check file path is correct
3. Verify export statement in source file
4. Check for typos

#### Issue: "Property 'X' does not exist"
**Solution:**
1. Check interface definition
2. Verify property name spelling
3. Check for optional properties (?)
4. Update type definitions

### 7. Wallou Integration Issues

#### Issue: API key not working
**Solution:**
1. Verify API key is correct
2. Check key is set before API calls
3. Verify API endpoint is correct
4. Check Wallou account status

#### Issue: Data transformation error
**Solution:**
1. Check data structure from API
2. Verify transformation logic
3. Add error logging
4. Check mock data format

#### Issue: Mock data not loading
**Solution:**
1. Verify mock data exists in `services/wallou.ts`
2. Check getMockPatients() function
3. Verify data structure matches interfaces
4. Check for syntax errors

### 8. Device-Specific Issues

#### Issue: Works on simulator but not on device
**Solution:**
1. Check network connectivity
2. Verify API endpoints are accessible
3. Check for platform-specific code
4. Test on physical device

#### Issue: iOS specific issue
**Solution:**
1. Check iOS-specific styling
2. Verify SafeAreaView usage
3. Check for iOS-specific APIs
4. Test on iOS simulator

#### Issue: Android specific issue
**Solution:**
1. Check Android-specific styling
2. Verify permissions are set
3. Check for Android-specific APIs
4. Test on Android emulator

### 9. Build Issues

#### Issue: Build fails
**Solution:**
```bash
# Clean build
npm run build:ios -- --clean
npm run build:android -- --clean

# Or rebuild from scratch
rm -rf .expo
npm install
npm run build:ios
```

#### Issue: App Store submission fails
**Solution:**
1. Check app version number
2. Verify bundle identifier
3. Check provisioning profiles
4. Review app store requirements

#### Issue: Play Store submission fails
**Solution:**
1. Check app version code
2. Verify package name
3. Check signing configuration
4. Review play store requirements

### 10. Network Issues

#### Issue: API calls timing out
**Solution:**
1. Check network connection
2. Verify API endpoint
3. Increase timeout duration
4. Check for firewall issues

#### Issue: CORS errors
**Solution:**
1. Check API CORS configuration
2. Verify request headers
3. Check for proxy issues
4. Test with different network

#### Issue: SSL certificate error
**Solution:**
1. Verify SSL certificate
2. Check API endpoint URL
3. Update certificates
4. Check for man-in-the-middle

## Debug Mode

### Enable Debug Logging
```typescript
// In any file
console.log('Debug:', data);

// Or use custom logger
import { errorLogger } from '@/utils/errorLogger';
errorLogger.sendErrorToParent('info', 'Debug message', data);
```

### React DevTools
1. Install React DevTools browser extension
2. Open DevTools in browser
3. Check component tree
4. Inspect props and state

### Expo DevTools
```bash
# Press 'j' in terminal to open debugger
# Press 'r' to reload
# Press 'm' to toggle menu
```

## Performance Profiling

### Check Bundle Size
```bash
npm run build:web
# Check dist folder size
```

### Profile with DevTools
1. Open React DevTools
2. Go to Profiler tab
3. Record interactions
4. Analyze performance

## Common Error Messages

### "Cannot read property 'X' of undefined"
- Check for null/undefined values
- Add null checks before accessing properties
- Use optional chaining (?.)

### "Invariant Violation"
- Check for duplicate keys in lists
- Verify component structure
- Check for circular dependencies

### "Module not found"
- Verify file path
- Check for typos
- Verify file exists
- Check import statement

### "Unexpected token"
- Check for syntax errors
- Verify file encoding
- Check for missing semicolons
- Verify JSX syntax

## Getting Help

1. **Check Documentation**
   - Read docs/ folder
   - Check code comments
   - Review README files

2. **Search Online**
   - React Native docs
   - Expo documentation
   - Stack Overflow
   - GitHub issues

3. **Debug Systematically**
   - Isolate the problem
   - Check recent changes
   - Test with minimal code
   - Use console logging

4. **Ask for Help**
   - Provide error message
   - Share code snippet
   - Describe steps to reproduce
   - Include environment info

## Reporting Bugs

When reporting bugs, include:
1. Error message
2. Steps to reproduce
3. Expected behavior
4. Actual behavior
5. Environment (OS, device, version)
6. Code snippet if applicable
7. Screenshots/videos if helpful

---

**Last Updated**: 2024  
**Version**: 1.0.0
