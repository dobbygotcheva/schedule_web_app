# 🧘 Yoga for Programmers - Class Schedule

A modern, interactive web application for browsing and enrolling in yoga classes designed specifically for programmers. Features dynamic content loading, elegant UI, and real-time class availability tracking.

![Project Screenshot](https://img.shields.io/badge/Status-Production%20Ready-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### Core Functionality
- **Interactive Tabbed Navigation** - Seamless switching between class levels
- **Dynamic AJAX Content Loading** - Fast, smooth page transitions without reload
- **Side Navigation Buttons** - Quick access to different skill levels
- **Welcome Page** - Comprehensive overview of all available classes
- **Real-time Enrollment System** - Track class capacity and availability

### User Experience
- **Visual Feedback** - Hover effects, active states, and smooth transitions
- **Responsive Design** - Clean layout that works across different screen sizes
- **Class Capacity Display** - See available spots before enrolling
- **Enrollment Confirmation** - Detailed next-steps after registration

### Class Levels
1. **Beginners** - Gentle introduction to yoga poses and breathing
2. **Intermediate** - More challenging poses and deeper stretches
3. **Advanced** - Intensive practice for experienced yogis

## 🚀 Quick Start

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3 (for local server) or any HTTP server

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/yoga-schedule.git
cd yoga-schedule
```

2. **Start a local web server**
```bash
# Using Python 3 (Recommended)
python3 -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js
npx http-server -p 8000
```

3. **Open in browser**
```
http://localhost:8000/classes.html
```

### Alternative: Direct File Access
You can also open `classes.html` directly in your browser, but using a local server is recommended to avoid CORS issues with AJAX requests.

## 📖 How to Use

1. **Browse Classes**: Click on the Welcome tab or any class level tab (Beginners, Intermediate, Advanced)
2. **View Schedules**: See weekly class times and availability
3. **Enroll**: Click the "Enroll" button on any class schedule
4. **Check Availability**: View real-time spot availability (max 15 students per class)
5. **Get Confirmation**: Receive enrollment details and next steps

## 📁 Project Structure

```
yoga-schedule/
├── classes.html              # Main application page
├── welcome.html              # Welcome/overview content
├── beginners.html            # Beginners schedule
├── intermediate.html         # Intermediate schedule
├── advanced.html             # Advanced schedule
├── process.html              # Enrollment confirmation page
├── css/
│   └── yoga.css              # Main stylesheet with layout and styling
├── scripts/
│   ├── schedule.js           # Core application logic and AJAX
│   └── utils.js              # Utility functions for cross-browser support
├── images/                   # All graphics and visual assets
│   ├── logo.jpg              # Main logo
│   ├── bgGradient.png        # Background gradient
│   ├── wrapperBg-trans.png   # Container background
│   ├── *Btn.jpg/png          # Navigation buttons (active/inactive)
│   ├── *Tab*.png             # Tab images (active/inactive)
│   └── x.gif                 # Schedule marker
└── README.md                 # This file
```

## 🎨 Design Features

### Visual Elements
- **Gradient Backgrounds** - Modern, calming color scheme
- **Smooth Transitions** - All interactive elements animate smoothly
- **Shadow Effects** - Depth and dimension for UI elements
- **Active States** - Clear visual feedback for user interactions
- **Rounded Corners** - Soft, approachable design

### Color Scheme
- Primary: `#1F394D` (Deep blue)
- Accent: `#6FB26F` (Calming green)
- Background: Gradient blue tones
- Text: Dark blue on light backgrounds

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with gradients, shadows, and transitions
- **Vanilla JavaScript** - No frameworks, pure ES5 compatible code
- **AJAX/XMLHttpRequest** - Dynamic content loading

### Browser Compatibility
- ✅ Chrome/Chromium 60+
- ✅ Firefox 55+
- ✅ Safari 11+
- ✅ Edge 79+

### Key JavaScript Functions
- `initPage()` - Initialize event handlers on page load
- `showTab()` - Handle tab clicks and load content via AJAX
- `showSchedule()` - Display loaded schedule content
- `createRequest()` - Cross-browser AJAX request creation
- `addEventHandler()` - Cross-browser event attachment

## 📊 Class Capacity System

Each class has a **maximum capacity of 15 students**:

| Class Level   | Current Enrollment | Available Spots | Status          |
|---------------|-------------------|-----------------|-----------------|
| Beginners     | 8 students        | 7 spots         | Open            |
| Intermediate  | 12 students       | 3 spots         | Filling Fast!   |
| Advanced      | 5 students        | 10 spots        | Open            |

Availability is displayed dynamically on the enrollment confirmation page.

## 🛠️ Development

### Local Development Setup
```bash
# Clone the repo
git clone https://github.com/yourusername/yoga-schedule.git
cd yoga-schedule

# Start development server
python3 -m http.server 8000

# Open in browser
open http://localhost:8000/classes.html
```

### File Watching (Optional)
For auto-refresh during development, use tools like:
- **Live Server** (VS Code extension)
- **Browser Sync**
- **Live Reload**

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).


## 🙏 Acknowledgments

- Design inspired by modern wellness applications
- Built with accessibility and usability in mind
- No external dependencies - pure web technologies
