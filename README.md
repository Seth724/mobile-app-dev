# Mobile App Development Assignment 📱

This repository contains two comprehensive todo applications demonstrating different mobile development approaches: **Flutter** and **React Native with Expo**. Both applications feature industry-level UI design, complete CRUD functionality, local data persistence, and modern development practices.

## 📋 Assignment Requirements

### ✅ Completed Features
- **Two separate mobile applications** (Flutter & React Native)
- **Industry-level UI design** with modern design systems
- **Complete CRUD operations** (Create, Read, Update, Delete)
- **Local data storage** (SQLite for Flutter, AsyncStorage for React Native)
- **Priority management system** (High, Medium, Low)
- **Due date functionality** with overdue indicators
- **Search and filter capabilities**
- **Statistics and analytics dashboard**
- **Cross-platform compatibility** (iOS & Android)
- **APK export capability** for both applications
- **Comprehensive documentation** for both projects

## 🏗️ Project Structure

```
mobile-app-dev/
├── flutter_todo/                 # Flutter Application
│   ├── lib/
│   │   ├── main.dart            # App entry point
│   │   ├── models/              # Data models
│   │   ├── services/            # Database & business logic
│   │   ├── providers/           # State management
│   │   ├── screens/             # Screen components
│   │   └── widgets/             # Reusable UI components
│   ├── android/                 # Android configurations
│   ├── ios/                     # iOS configurations
│   └── README.md               # Flutter project documentation
│
├── react_native_todo/           # React Native Application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── context/             # React Context for state
│   │   ├── screens/             # Screen components
│   │   ├── services/            # AsyncStorage operations
│   │   └── types/               # TypeScript definitions
│   ├── App.tsx                 # App entry point
│   └── README.md               # React Native project documentation
│
└── README.md                   # This main documentation
```

## 🎯 Applications Overview

### 🎯 Flutter Todo App

A comprehensive todo application built with Flutter, showcasing:

**Technology Stack:**
- **Flutter** 3.24+ with Material Design 3
- **Provider** for state management
- **SQLite** with sqflite for data persistence
- **Google Fonts** for typography
- **Staggered Animations** for smooth UX

**Key Features:**
- Material Design 3 theming with dynamic colors
- SQLite database with proper indexing
- Provider pattern for reactive state management
- Custom animated widgets and transitions
- Comprehensive statistics dashboard
- Advanced filtering and search capabilities

### ⚛️ React Native Todo App

A modern todo application built with React Native and Expo, featuring:

**Technology Stack:**
- **React Native** 0.74+ with Expo SDK 51+
- **TypeScript** for type safety
- **React Context API** with useReducer for state management
- **AsyncStorage** for data persistence
- **React Navigation v6** for navigation
- **Expo Vector Icons** for iconography

**Key Features:**
- TypeScript integration for enhanced developer experience
- React Context API with useReducer pattern
- Bottom tab navigation with React Navigation
- AsyncStorage for reliable data persistence
- Modern UI with Material Design inspiration
- Comprehensive component architecture

## 🚀 Quick Start Guide

### Prerequisites

**For both applications:**
- Git installed
- Node.js (v16+) installed

**For Flutter:**
- Flutter SDK (3.24+)
- Android Studio or VS Code with Flutter extensions
- Android SDK / Xcode (for iOS)

**For React Native:**
- Expo CLI (`npm install -g @expo/cli`)
- Android Studio or Xcode (optional, can use Expo Go)

### Installation Steps

#### 1. Clone the Repository
```bash
git clone https://github.com/Seth724/mobile-app-dev.git
cd mobile-app-dev
```

#### 2. Setup Flutter Application
```bash
cd flutter_todo
flutter pub get
flutter run
```

#### 3. Setup React Native Application
```bash
cd ../react_native_todo
npm install
npx expo start
```

## 📱 Building APK Files

### Flutter APK Build
```bash
cd flutter_todo
flutter build apk --release
# APK location: build/app/outputs/flutter-apk/app-release.apk
```

### React Native APK Build
```bash
cd react_native_todo
npx expo build:android
# Or using EAS Build (recommended):
npm install -g eas-cli
eas build --platform android
```

## 🎨 Design Philosophy

Both applications follow modern design principles:

### Flutter App Design
- **Material Design 3** with adaptive color schemes
- **Consistent spacing** using Flutter's design tokens
- **Smooth animations** with staggered and hero animations
- **Responsive layouts** adapting to different screen sizes
- **Accessibility** features built-in

### React Native App Design
- **Material Design inspired** components
- **Consistent typography** and color schemes
- **Interactive animations** for better user feedback
- **Modern card-based layouts**
- **Cross-platform consistency**

## 📊 Feature Comparison

| Feature | Flutter App | React Native App |
|---------|-------------|------------------|
| **Platform** | Native compilation | JavaScript bridge |
| **State Management** | Provider pattern | React Context API |
| **Database** | SQLite (sqflite) | AsyncStorage |
| **Navigation** | Built-in Navigator | React Navigation |
| **Animations** | Native animations | React Native Animated |
| **Theming** | Material 3 | Custom theme system |
| **Performance** | Near-native | Good with optimizations |
| **Development Speed** | Fast with hot reload | Fast with Expo tools |

## 🛠️ Architecture Patterns

### Flutter Architecture
```
Presentation Layer (Widgets)
    ↓
Business Logic Layer (Providers)
    ↓
Data Layer (Services)
    ↓
Database Layer (SQLite)
```

### React Native Architecture
```
Presentation Layer (Components)
    ↓
State Management (Context API)
    ↓
Service Layer (Todo Service)
    ↓
Storage Layer (AsyncStorage)
```

## 🔧 Development Tools Used

### Flutter Development
- **Flutter Inspector** for widget debugging
- **Dart DevTools** for performance analysis
- **Flutter Analyzer** for code quality
- **Hot Reload** for rapid development

### React Native Development
- **Expo DevTools** for debugging
- **React DevTools** for component inspection
- **TypeScript compiler** for type checking
- **Metro Bundler** for fast refresh

## 📈 Performance Optimizations

### Flutter Optimizations
- **Lazy loading** with ListView.builder
- **Provider selectors** for targeted rebuilds
- **Database indexing** for fast queries
- **Widget recycling** for memory efficiency

### React Native Optimizations
- **FlatList** with keyExtractor for large lists
- **React.memo** for component optimization
- **useCallback** and **useMemo** for expensive operations
- **AsyncStorage batching** for bulk operations

## 🧪 Testing Strategy

### Flutter Testing
- **Unit tests** for business logic
- **Widget tests** for UI components
- **Integration tests** for user flows
- **Golden tests** for visual regression

### React Native Testing
- **Jest** for unit testing
- **React Native Testing Library** for component tests
- **Detox** for end-to-end testing
- **TypeScript** for compile-time error catching

## 🚀 Deployment Options

### Flutter Deployment
- **Google Play Store** (Android App Bundle)
- **Apple App Store** (iOS Archive)
- **Direct APK** distribution
- **Firebase App Distribution** for testing

### React Native Deployment
- **Expo Application Services (EAS)** for managed builds
- **Google Play Store** via EAS Submit
- **Apple App Store** via EAS Submit
- **Over-the-air updates** with Expo Updates

## 📚 Learning Outcomes

This project demonstrates proficiency in:

### Technical Skills
- **Cross-platform mobile development** with two different approaches
- **State management patterns** (Provider vs Context API)
- **Database integration** (SQLite vs AsyncStorage)
- **Modern UI development** with platform-specific design systems
- **TypeScript integration** for type safety
- **Navigation patterns** in mobile applications

### Software Engineering Practices
- **Clean architecture** with separation of concerns
- **Component-based development** for reusability
- **Error handling** and loading states
- **Performance optimization** techniques
- **Code documentation** and project structure
- **Version control** with Git

## 🤝 Contributing

Both applications are open for contributions. Please:

1. Fork the repository
2. Create a feature branch
3. Follow the coding standards for each platform
4. Write comprehensive tests
5. Update documentation
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Seth724** - [GitHub Profile](https://github.com/Seth724)

### Contact Information
- GitHub: [@Seth724](https://github.com/Seth724)
- Repository: [mobile-app-dev](https://github.com/Seth724/mobile-app-dev)

## 🙏 Acknowledgments

- **Flutter Team** for the excellent framework and documentation
- **React Native Community** for maintaining the ecosystem
- **Expo Team** for simplifying React Native development
- **Material Design Team** for design guidelines
- **Open Source Community** for packages and inspiration

---

*This project showcases modern mobile development practices using both Flutter and React Native, demonstrating versatility in cross-platform development approaches.*