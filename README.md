# Shadow Map Visualization 🌍☀️

An interactive 3D web application built with React and Three.js that visualizes how buildings cast shadows based on geographic location, date, time, and sun position throughout the day and year.

## ✨ Features

- **🌍 Interactive 3D Earth Globe** - Rotate and explore with orbit controls
- **📍 Location Navigation** - Navigate to any coordinates or use preset cities
- **🏢 Configurable Buildings** - Adjust building height, width, and depth in real-time
- **☀️ Accurate Solar Calculations** - Using SunCalc library for precise sun positioning
- **🌓 Realistic Shadow Rendering** - Shadows cast on both the globe surface and ground plane
- **🎬 Daily Animation** - Watch shadows change throughout a 24-hour period
- **📅 Yearly Animation** - Visualize seasonal shadow variations at a specific time
- **⚡ Instant Updates** - All controls update automatically without button clicks
- **🎨 Modern UI** - Glassmorphism design with smooth animations

## 🚀 Demo

Experience the live demo: [Shadow Map Visualization](#) *(coming soon)*

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Three.js** - 3D graphics
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **SunCalc** - Solar position calculations
- **Vite** - Build tool and dev server

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/shadow-map-visualization.git

# Navigate to project directory
cd shadow-map-visualization

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173/`

## 🎮 Usage

### Navigation
- **Mouse Drag**: Rotate the view
- **Mouse Wheel**: Zoom in/out
- **Preset Cities**: Quick jump to São Paulo, New York, London, or Tokyo

### Controls
1. **Location**: Enter latitude/longitude or click a preset city
2. **Date & Time**: Select date and adjust time slider
3. **Building**: Configure height, width, and depth
4. **Animations**:
   - **Daily**: Watch shadow progression throughout the day
   - **Yearly**: See seasonal variations at a fixed time (e.g., 2 PM)
5. **Animation Speed**: Adjust from 0.1x to 5x

### Info Panel
View real-time information:
- Current date and time
- Location coordinates
- Sun altitude and azimuth
- Day/Night status

## 🎯 Use Cases

- **Architecture & Urban Planning** - Visualize shadow impact for building designs
- **Solar Panel Optimization** - Understand sun exposure patterns
- **Photography** - Plan golden hour shoots at any location
- **Education** - Learn about solar geometry and seasonal changes
- **Research** - Study shadow patterns for climate analysis

## 🏗️ Project Structure

```
shadow-map/
├── src/
│   ├── components/
│   │   ├── EarthGlobe.jsx      # 3D Earth sphere
│   │   ├── Building.jsx         # Building geometry
│   │   ├── SunLight.jsx         # Directional sun light
│   │   ├── GroundPlane.jsx      # Shadow receiver
│   │   ├── ControlPanel.jsx     # UI controls
│   │   └── InfoPanel.jsx        # Info display
│   ├── utils/
│   │   ├── solarCalculations.js # Sun position math
│   │   └── coordinateUtils.js   # Coordinate transformations
│   ├── App.jsx                  # Main application
│   ├── App.css                  # Styles
│   └── main.jsx                 # Entry point
├── public/
├── index.html
├── package.json
└── vite.config.js
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [SunCalc](https://github.com/mourner/suncalc) - Solar position calculations
- [Three.js](https://threejs.org/) - 3D graphics library
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - React renderer for Three.js
- [Vite](https://vitejs.dev/) - Fast build tool

---

⭐ Star this repository if you find it helpful!
