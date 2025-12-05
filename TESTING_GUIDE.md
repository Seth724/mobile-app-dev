# Testing Guide for Mobile Todo Applications

This comprehensive guide covers testing strategies, setup, and execution for both Flutter and React Native todo applications, including unit tests, widget tests, integration tests, and end-to-end testing.

## 📱 Testing Overview

### Testing Pyramid

```
    /\
   /E2E\     <- End-to-End Tests (Few, High-level)
  /______\
 /INTEGRATION\ <- Integration Tests (Some, Medium-level)
/____________\
/UNIT TESTS  \   <- Unit Tests (Many, Low-level)
```

## 🚀 Flutter App Testing

### 🛠️ Setup Instructions

#### 1. Install Testing Dependencies

```bash
cd flutter_todo

# Add testing dependencies to pubspec.yaml
flutter pub add --dev mockito build_runner integration_test sqflite_common_ffi

# Install dependencies
flutter pub get

# Generate mock classes
dart run build_runner build --delete-conflicting-outputs
```

#### 2. Project Structure
```
flutter_todo/
├── test/
│   ├── unit/
│   │   ├── models/
│   │   │   └── todo_test.dart
│   │   ├── services/
│   │   │   └── database_service_test.dart
│   │   └── providers/
│   │       └── todo_provider_test.dart
│   ├── widget/
│   │   ├── todo_item_test.dart
│   │   └── filter_chip_bar_test.dart
│   └── integration/
│       └── app_integration_test.dart
```

### 🧪 Running Flutter Tests

#### Unit Tests
```bash
# Run all unit tests
flutter test test/unit/

# Run specific test file
flutter test test/unit/models/todo_test.dart

# Run with coverage
flutter test --coverage
open coverage/lcov/index.html  # View coverage report
```

#### Widget Tests
```bash
# Run widget tests
flutter test test/widget/

# Run specific widget test
flutter test test/widget/todo_item_test.dart
```

#### Integration Tests
```bash
# Run integration tests on connected device
flutter test integration_test/

# Run on specific device
flutter devices
flutter test integration_test/ -d <device-id>
```

### 📊 Test Coverage

```bash
# Generate coverage report
flutter test --coverage

# Install lcov (if not installed)
# macOS: brew install lcov
# Ubuntu: sudo apt-get install lcov

# Generate HTML report
genhtml coverage/lcov.info -o coverage/html

# Open coverage report
open coverage/html/index.html
```

## ⚛️ React Native App Testing

### 🛠️ Setup Instructions

#### 1. Install Testing Dependencies

```bash
cd react_native_todo

# Install testing dependencies
npm install --save-dev @testing-library/react-native @testing-library/jest-native jest-expo detox @types/jest ts-jest

# Install additional tools for E2E testing
npm install --save-dev detox-cli
```

#### 2. Configuration Files

**jest.config.json**
```json
{
  "preset": "jest-expo",
  "setupFilesAfterEnv": ["@testing-library/jest-native/extend-expect"],
  "transformIgnorePatterns": [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*)"
  ]
}
```

**.detoxrc.json** (for E2E testing)
```json
{
  "testRunner": "jest",
  "configurations": {
    "ios": {
      "type": "ios.simulator",
      "device": { "type": "iPhone 14" }
    }
  }
}
```

### 🧪 Running React Native Tests

#### Unit Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test file
npm test -- TodoService.test.ts

# Run with coverage
npm run test:coverage
```

#### Component Tests
```bash
# Test React components
npm test -- components/

# Test specific component
npm test -- TodoItem.test.tsx
```

#### E2E Tests (Detox)
```bash
# Build app for testing
npm run e2e:build

# Run E2E tests
npm run e2e:test

# Run on specific simulator
detox test --configuration ios
```

## 📋 Testing Different Device Types

### Flutter Testing on Multiple Devices

#### Android Testing
```bash
# List available Android emulators
flutter emulators

# Launch specific emulator
flutter emulators --launch <emulator_id>

# Run tests on Android
flutter test integration_test/ -d android
```

#### iOS Testing (macOS only)
```bash
# List available iOS simulators
xcrun simctl list devices

# Run tests on iOS
flutter test integration_test/ -d ios
```

#### Web Testing
```bash
# Run on web
flutter test integration_test/ -d web-server
```

### React Native Testing on Multiple Devices

#### iOS Testing
```bash
# List available iOS simulators
xcrun simctl list devices

# Run tests on specific iOS version
detox test --configuration ios --device-name "iPhone 14"
```

#### Android Testing
```bash
# List Android emulators
emulator -list-avds

# Start Android emulator
emulator -avd Pixel_4_API_30

# Run tests on Android
detox test --configuration android
```

## 🔧 Device-Specific Testing Commands

### Physical Device Testing

#### Flutter - Android Device
```bash
# Enable developer options and USB debugging on device
# Connect device via USB

# Check connected devices
flutter devices

# Run tests on physical device
flutter test integration_test/ -d <device-id>

# Run app on device for manual testing
flutter run -d <device-id>
```

#### Flutter - iOS Device (macOS + Xcode required)
```bash
# Connect iOS device via USB
# Trust computer on device

# Run on physical iOS device
flutter run -d <device-id>

# Run tests on physical device
flutter test integration_test/ -d <device-id>
```

#### React Native - Physical Devices
```bash
# Android - Enable USB debugging
adb devices  # Verify device connection

# iOS - Connect via cable, trust computer
# Ensure device is registered in Apple Developer account

# Run app on physical device
expo run:android --device
expo run:ios --device
```

### Tablet Testing

#### Flutter Tablet Testing
```bash
# Create tablet AVD in Android Studio
# Or use iPad simulator

# Run tests on tablet
flutter test integration_test/ -d <tablet-device-id>

# Test responsive design
flutter test test/widget/ --dart-define=TABLET_MODE=true
```

#### React Native Tablet Testing
```bash
# Create tablet emulator
# Android: Use Android Studio AVD Manager
# iOS: Use iPad simulator

# Test on tablet
detox test --configuration ios --device-name "iPad Air"
```

## 📱 Responsive Design Testing

### Testing Different Screen Sizes

#### Flutter
```dart
// In your widget tests
testWidgets('should adapt to different screen sizes', (WidgetTester tester) async {
  // Test phone screen
  tester.view.physicalSize = const Size(400, 800);
  tester.view.devicePixelRatio = 1.0;
  
  await tester.pumpWidget(MyApp());
  // Assert phone layout
  
  // Test tablet screen
  tester.view.physicalSize = const Size(1024, 768);
  await tester.pumpWidget(MyApp());
  // Assert tablet layout
  
  // Cleanup
  tester.view.resetPhysicalSize();
});
```

#### React Native
```typescript
// Mock device dimensions in tests
jest.mock('react-native', () => ({
  ...jest.requireActual('react-native'),
  Dimensions: {
    get: jest.fn().mockReturnValue({ width: 400, height: 800 })
  }
}));
```

## ⚡ Performance Testing

### Flutter Performance Testing

```bash
# Profile app performance
flutter run --profile

# Analyze build size
flutter build apk --analyze-size

# Memory usage profiling
flutter run --profile --trace-systrace

# Profile integration tests
flutter test integration_test/ --profile
```

### React Native Performance Testing

```bash
# Profile with Flipper
npm run android  # With Flipper debugging

# Bundle size analysis
npx expo export --dump-assetmap

# Performance monitoring in tests
# Add performance assertions in E2E tests
```

## 🔍 Debugging Test Failures

### Flutter Test Debugging

```bash
# Run tests in verbose mode
flutter test --verbose

# Debug specific test
flutter test test/unit/models/todo_test.dart --verbose

# Run single test
flutter test test/unit/models/todo_test.dart --name "should create todo"

# Debug widget tests with screenshots
flutter test --update-goldens  # Update golden files
```

### React Native Test Debugging

```bash
# Run Jest in debug mode
node --inspect-brk node_modules/.bin/jest --runInBand

# Debug specific test
npm test -- --testNamePattern="should create todo"

# Debug with Chrome DevTools
npm test -- --detectOpenHandles --forceExit
```

## 📊 Test Reports and CI/CD

### Generating Test Reports

#### Flutter
```bash
# Generate test reports
flutter test --machine --coverage > test_results.json

# Convert to JUnit format (for CI)
# Use package:test_reporter
```

#### React Native
```bash
# Generate JUnit XML reports
npm test -- --testResultsProcessor=jest-junit

# Generate HTML coverage report
npm run test:coverage -- --coverageReporters=html
```

### CI/CD Integration

#### GitHub Actions Example
```yaml
name: Mobile App Tests
on: [push, pull_request]

jobs:
  flutter-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: subosito/flutter-action@v2
      - run: flutter test --coverage
      - uses: codecov/codecov-action@v3

  react-native-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm install
      - run: npm test -- --coverage
```

## 🎯 Test Quality Metrics

### Coverage Goals
- **Unit Tests**: > 90% code coverage
- **Widget/Component Tests**: > 80% coverage
- **Integration Tests**: > 70% critical path coverage

### Test Categories

#### Unit Tests (Fast, Isolated)
- Model classes
- Service functions
- Utility functions
- Business logic

#### Integration Tests (Medium Speed)
- Database operations
- API interactions
- State management
- Navigation flows

#### E2E Tests (Slow, Comprehensive)
- User workflows
- Cross-platform functionality
- Real device testing
- Performance validation

## 🚨 Common Testing Issues and Solutions

### Flutter Issues

**Issue: "Bad state: No element"**
```dart
// Solution: Use waitFor
await tester.pump();
await tester.pumpAndSettle();
```

**Issue: Golden file mismatches**
```bash
# Update golden files
flutter test --update-goldens
```

### React Native Issues

**Issue: "Module not found" in tests**
```javascript
// Solution: Update Jest transformIgnorePatterns
"transformIgnorePatterns": [
  "node_modules/(?!(@react-native|react-native)/)"
]
```

**Issue: AsyncStorage not working in tests**
```javascript
// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage');
```

## 📚 Best Practices Summary

### ✅ Do's
- Write tests before implementing features (TDD)
- Use descriptive test names
- Keep tests isolated and independent
- Test edge cases and error conditions
- Use appropriate test doubles (mocks, stubs)
- Maintain test coverage above 80%
- Run tests frequently during development

### ❌ Don'ts
- Don't write tests that depend on external services
- Don't test implementation details
- Don't ignore failing tests
- Don't write overly complex test setups
- Don't forget to test error scenarios
- Don't skip accessibility testing

This guide ensures comprehensive testing across different devices and platforms, maintaining high quality and reliability for both mobile applications.