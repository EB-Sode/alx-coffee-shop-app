# Frontend Application – Development Documentation

## Overview

This repository documents the end-to-end development of the frontend application built as part of the ProDev Frontend Engineering journey. The application targets **mobile-first delivery and logistics use cases**, with a focus on clean UI, predictable navigation, cross-platform compatibility, and scalable architecture.

The project was developed using **React Native with Expo**, while intentionally transitioning away from **Expo Router** in favor of **React Navigation** to gain more explicit control over navigation behavior and application structure.

---

## Key Features

* **Cross-platform support**: Runs on Android, iOS, and Web
* **React Navigation-based routing** (Stack & Tab navigation)
* **Delivery tracking interface**
* **Map integration**

  * Native maps on mobile
  * Placeholder/static map for web compatibility
* **Reusable UI components**
* **TypeScript-first development**
* **Separation of concerns (screens, components, navigation)**
* **Error handling for platform-specific limitations**

---

## Tech Stack

### Core

* React Native
* Expo (custom-managed usage)
* TypeScript

### Navigation

* @react-navigation/native
* @react-navigation/native-stack
* @react-navigation/bottom-tabs

### UI & Utilities

* React Native Gesture Handler
* React Native Reanimated
* Expo Vector Icons

### Platform APIs

* react-native-maps (mobile)
* WebView / placeholder rendering (web)

---

## Project Structure

```text
src/
├── components/
│   ├── CoffeeCard/
│   ├── DeliveryMap/
│   └── PrimaryButton/
│
├── constants/
│   ├── colors/
│   ├── spacing/
│   └── typography/
|
├── navigation/
│   ├── AppNavigator.tsx
│
├── pages/
│   ├── ProductDetailsPage.tsx
│   ├── DeliveryPage.tsx
│   ├── OnboardingPage.tsx
│   ├── HomePage.tsx
│   └── CoffeeOrder.tsx
│
├── assets/
│   ├── images/
│   └── icons/
│   └── fonts/
├── utils/
│   └── platform.ts
│
└── App.tsx

```

---

## Navigation Architecture

### Why React Navigation over Expo Router

Expo Router was initially explored for file-based routing, but several limitations were encountered:

* Reduced control over navigation state
* Difficulties debugging nested routes
* Web and mobile inconsistencies

Switching to **React Navigation** provided:

* Explicit navigation flow
* Better stack and tab control
* Easier platform-based conditional rendering
* Improved debugging and maintainability

### Navigation Flow

* **Root Stack Navigator**
* **Bottom Tab Navigator** for primary screens
* Nested stacks for feature-specific flows

---

## Map Handling Strategy

### Mobile

* `react-native-maps` used for live map rendering
* Full interaction (zoom, markers, tracking)

### Web

* Native maps are not fully supported
* Implemented a **placeholder/static map view**
* Prevents crashes and ensures UI consistency

This was handled using platform checks:

```ts
import { Platform } from 'react-native';

if (Platform.OS === 'web') {
  // render placeholder
} else {
  // render native map
}
```

---

## Asset Management

* Assets imported using ES module syntax
* `require()` avoided due to strict TypeScript and bundler rules
* Centralized asset exports used where necessary

---

## Development Process

1. **Project initialization with Expo**
2. **UI prototyping and screen layout**
3. **Navigation setup and refactor**
4. **Platform-specific feature handling**
5. **Type safety improvements**
6. **Performance and structure cleanup**
7. **Documentation and final polish**

---

## Challenges Faced

### Navigation Conflicts

* Confusion when mixing Expo Router and React Navigation
* Required full removal of Expo Router to avoid conflicts

### Platform Differences

* Maps working on mobile but failing on web
* WebView limitations

### Asset Imports

* `require()` forbidden errors
* Required refactoring to static imports

### TypeScript Strictness

* Navigation props typing
* Web vs native component compatibility

---

## Lessons Learned

* Explicit navigation scales better for complex apps
* Platform checks are essential in cross-platform apps
* Early architectural decisions significantly impact maintainability
* TypeScript strict mode catches issues early but requires discipline

---

## Future Improvements

* Dynamic map provider for web
* State management (Zustand / Redux Toolkit)
* Authentication flow
* API integration for live delivery data
* Improved error boundaries

---

## Author

**Etiemana Sode**
Frontend / Backend Engineer (in progress)
Cybersecurity & Software Engineering Background

---

## Status

This frontend is actively evolving and serves as a strong foundation for more advanced features and backend integration.
