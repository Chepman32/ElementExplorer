# ElementExplorer - Interactive Periodic Table App

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-lightgrey.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Discover the Periodic Table in an interactive, beautiful way**

⚛️ 118 Elements | 🎨 3D Visualizations | 📚 Complete Data | 🎯 Interactive Quizzes

</div>

---

## 📱 Overview

ElementExplorer is a comprehensive, offline-first periodic table application built with React Native and Expo. Designed for students, educators, chemists, and science enthusiasts, it provides an engaging way to explore chemical elements with rich data, 3D atomic visualizations, and interactive learning tools.

## ✨ Features

### 🗂️ Core Features

- **Full Periodic Table** - All 118 elements with color-coded categories
- **Interactive Element Cards** - Tap any element for detailed information
- **3D Bohr Model** - Animated electron shell visualizations using React Native Skia
- **Temperature Slider** - See element states (solid/liquid/gas) at different temperatures
- **Property Visualization Modes** - View electronegativity, ionization energy, and more

### 🔍 Discovery & Learning

- **Smart Search** - Find elements by name, symbol, or atomic number
- **Advanced Filtering** - Filter by category, state, period, or group
- **Discovery Timeline** - Explore when and by whom each element was discovered
- **Element Comparison** - Compare up to 4 elements side-by-side
- **Quiz Mode** - Test your knowledge with randomized questions

### 📊 Element Data

Each element includes:
- **Physical Properties**: Atomic mass, density, melting/boiling points, atomic radius, crystal structure
- **Chemical Properties**: Electron configuration, electronegativity, ionization energy, oxidation states
- **Historical Information**: Discoverer, year, location, etymology
- **Isotopes**: Mass numbers, abundances, radioactivity, half-lives
- **Practical Uses**: Common applications and real-world uses

### 🎯 Interactive Features

- **Gesture Controls**:
  - Tap: View element details
  - Long-press: Add to favorites
  - Pinch: Zoom 3D models
  - Swipe: Navigate between elements

- **Favorites System** - Save and organize your favorite elements
- **Premium Features** - Advanced quizzes, AR mode, export capabilities (placeholder)

## 🏗️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation (Stack, Tab, Drawer)
- **Animations**: React Native Reanimated
- **Graphics**: React Native Skia
- **Gestures**: React Native Gesture Handler
- **Storage**: AsyncStorage

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/ElementExplorer.git
cd ElementExplorer

# Install dependencies
npm install --legacy-peer-deps

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web
```

## 📁 Project Structure

```
ElementExplorer/
├── src/
│   ├── components/        # Reusable UI components
│   │   └── BohrModel.tsx  # 3D atomic model visualization
│   ├── constants/         # App constants and theme
│   │   └── colors.ts      # Color scheme and element categories
│   ├── data/              # Element data and utilities
│   │   └── elements.ts    # Complete periodic table data (118 elements)
│   ├── navigation/        # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/           # All app screens
│   │   ├── SplashScreen.tsx
│   │   ├── PeriodicTableScreen.tsx
│   │   ├── ElementDetailScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── ComparisonScreen.tsx
│   │   ├── QuizScreen.tsx
│   │   ├── TimelineScreen.tsx
│   │   ├── FavoritesScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── PremiumScreen.tsx
│   ├── types/             # TypeScript type definitions
│   │   ├── element.ts
│   │   └── navigation.ts
│   └── utils/             # Utility functions
├── assets/                # Images, fonts, icons
├── App.tsx                # App entry point
├── package.json
└── tsconfig.json
```

## 🎨 Design Philosophy

ElementExplorer follows a dark theme optimized for readability and visual appeal:

- **Color-coded Categories**: Each element category has a distinct color
- **Minimalist Interface**: Clean, uncluttered design focused on content
- **Smooth Animations**: Fluid transitions and interactions
- **Accessibility**: High contrast ratios and readable fonts

### Element Categories & Colors

| Category | Color | Elements |
|----------|-------|----------|
| Alkali Metals | Red | Li, Na, K, Rb, Cs, Fr |
| Alkaline Earth Metals | Orange | Be, Mg, Ca, Sr, Ba, Ra |
| Transition Metals | Yellow | Sc-Zn, Y-Cd, La, Hf-Hg, Ac, Rf-Cn |
| Post-transition Metals | Green | Al, Ga, In, Sn, Tl, Pb, Bi, Po, Fl |
| Metalloids | Blue | B, Si, Ge, As, Sb, Te |
| Nonmetals | Purple | H, C, N, O, P, S, Se |
| Halogens | Pink | F, Cl, Br, I, At, Ts |
| Noble Gases | Light Green | He, Ne, Ar, Kr, Xe, Rn, Og |
| Lanthanides | Light Pink | Ce-Lu |
| Actinides | Light Purple | Th-Lr |

## 🎓 Educational Use

ElementExplorer is perfect for:

- **Students**: Learn chemistry fundamentals through interactive exploration
- **Teachers**: Visual aid for teaching periodic table concepts
- **Researchers**: Quick reference for element properties
- **Enthusiasts**: Explore the fascinating world of chemistry

## 🚀 Features Roadmap

### Implemented ✅
- [x] Complete periodic table with 118 elements
- [x] Element detail screens with comprehensive data
- [x] 3D Bohr model visualizations
- [x] Temperature slider for state visualization
- [x] Search and filter functionality
- [x] Element comparison tool
- [x] Quiz mode with multiple question types
- [x] Discovery timeline
- [x] Favorites system
- [x] Settings and preferences

### Future Enhancements 🔮
- [ ] AR mode for viewing elements in space
- [ ] Compound library and molecular structures
- [ ] Advanced quiz modes (timed, expert level)
- [ ] Data export (CSV, PDF)
- [ ] Custom themes and color schemes
- [ ] Offline Wikipedia integration
- [ ] Chemical equation balancer
- [ ] Periodic trends graphs
- [ ] Element pronunciation audio
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

### Development Guidelines

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Element data sourced from public domain chemistry databases
- Icons and emoji from system defaults
- Inspired by the beauty of chemistry and the periodic table

## 📞 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/ElementExplorer/issues)
- **Email**: support@elementexplorer.app
- **Website**: www.elementexplorer.app

---

<div align="center">

**Made with ⚛️ and ❤️ for chemistry enthusiasts**

[Download on App Store](#) | [Get it on Google Play](#)

</div>
