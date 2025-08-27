# Digital Clock Web Application

A modern, feature-rich digital clock web application built with React and TypeScript, featuring real-time time display, alarm functionality, theme switching, and persistent user preferences.

## ✨ Features

### Phase 1 & 2 (Completed)
- **Real-time Clock**: Display current time in HH:MM:SS format, updating every second
- **Format Toggle**: Switch between 12-hour (AM/PM) and 24-hour formats
- **Custom Time Input**: Allow users to set and display a custom time for testing/debugging purposes
- **Theme Toggle**: Light/dark theme switching with smooth transitions
- **Responsive Design**: Mobile-first approach with desktop optimization
- **Data Persistence**: Save user preferences and theme choice in local storage

### Future Features (Phase 3 & 4)
- **Alarm Management**: Create, edit, and delete multiple alarms
- **Notification System**: Browser notifications and audio alerts
- **Snooze Functionality**: Basic snooze feature with 5-minute increments
- **Multiple Time Zones**: Support for different time zones
- **Stopwatch/Timer**: Additional time-related features

## 🚀 Tech Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **UI Library**: Material-UI (MUI) v5
- **Styling**: Emotion (CSS-in-JS)
- **Date/Time**: date-fns
- **Forms**: react-hook-form
- **Notifications**: react-hot-toast

## 📁 Project Structure

```
src/
├── components/
│   ├── Clock/
│   │   ├── DigitalClock.tsx      # Main clock component
│   │   ├── TimeDisplay.tsx       # Time display with animations
│   │   ├── FormatToggle.tsx      # 12/24 hour format toggle
│   │   └── CustomTimeInput.tsx   # Custom time input form
│   ├── Theme/
│   │   └── ThemeToggle.tsx       # Theme switch button
│   └── Layout/
│       ├── Header.tsx            # App header with title
│       └── MainLayout.tsx        # Main layout wrapper
├── hooks/
│   ├── useClock.ts               # Clock logic and state
│   └── useTheme.ts               # Theme management
├── contexts/
│   └── ThemeContext.tsx          # Theme context provider
├── types/
│   ├── clock.types.ts            # Clock-related types
│   └── theme.types.ts            # Theme-related types
├── utils/
│   ├── timeUtils.ts              # Time formatting utilities
│   └── storageUtils.ts           # Local storage utilities
└── styles/
    └── theme.ts                  # MUI theme configuration
```

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digital-clock-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📱 Usage

### Basic Clock Display
- The clock automatically displays the current time and updates every second
- Time is shown in large, easy-to-read format with smooth animations

### Time Format Switching
- Use the toggle buttons to switch between 12-hour and 24-hour formats
- Changes are applied immediately and persisted across sessions

### Custom Time Input
- Set a custom time for testing purposes using the time picker
- The clock will display your custom time instead of the current time
- Use the "Reset" button to return to real-time display

### Theme Switching
- Click the theme toggle button in the header to switch between light and dark themes
- Theme preference is automatically saved and restored on page refresh

## 🎨 Design Features

- **Modern UI**: Clean, minimalist design using Material-UI components
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Responsive Layout**: Optimized for both mobile and desktop devices
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Glassmorphism**: Subtle backdrop blur effects and transparency

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- TypeScript for type safety
- Functional components with hooks
- Material-UI for consistent design
- Responsive design principles
- Accessibility best practices

## 🌟 Future Enhancements

- **Alarm System**: Full alarm management with notifications
- **Time Zones**: Support for multiple time zones
- **Stopwatch/Timer**: Additional time measurement tools
- **Custom Themes**: User-defined color schemes
- **PWA Support**: Progressive web app capabilities
- **Offline Mode**: Service worker for offline access

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.
