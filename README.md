# eLEARNING - Modern React Frontend

A modern, responsive e-learning platform built with **React**, **Vite**, and **Tailwind CSS**. This project showcases a professional e-learning website with interactive features and beautiful design.

## 🚀 Features

### Core Features

- **Modern React Architecture** - Built with React 18 and functional components
- **Vite Build Tool** - Fast development and optimized production builds
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Responsive Design** - Mobile-first approach with perfect mobile experience
- **Interactive Components** - Smooth animations and hover effects

### Interactive Elements

- **Hero Section** - Full-screen hero with background image and navigation arrows
- **Navigation Menu** - Dropdown menus and mobile hamburger menu
- **Course Cards** - Interactive cards with hover effects and overlays
- **Testimonials Slider** - Auto-sliding carousel with dot navigation
- **Contact Forms** - Form validation and submission feedback
- **Newsletter Subscription** - Email subscription with validation
- **Animated Counters** - Statistics that animate when scrolled into view

### Design Features

- **Clean Logo & Branding** - Minimal "eLEARNING" logo with book icon
- **Consistent Color Scheme** - Teal primary colors with blue accents
- **Modern Typography** - Inter font family for excellent readability
- **Smooth Animations** - CSS transitions and Framer Motion-like effects
- **Professional Layout** - Clean, organized sections with proper spacing

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, customizable icons
- **PostCSS** - CSS processing
- **ESLint** - Code linting and formatting

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd elearning-vite
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`
   - The development server will automatically open your browser

## 🏗️ Project Structure

```
elearning-vite/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx     # Navigation and logo
│   │   ├── Hero.jsx       # Hero section with background
│   │   ├── Features.jsx   # Feature cards
│   │   ├── Courses.jsx    # Course showcase
│   │   ├── About.jsx      # About section with stats
│   │   ├── Testimonials.jsx # Testimonials carousel
│   │   ├── Contact.jsx    # Contact form
│   │   └── Footer.jsx     # Footer with links
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # React entry point
│   ├── index.css          # Global styles and Tailwind
│   └── App.css            # App-specific styles
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── README.md              # Project documentation
```

## 🎨 Design System

### Color Palette

- **Primary**: Teal (#00d4aa) - Main brand color
- **Secondary**: Blue gradients - Accent colors
- **Background**: Light gray (#f8f9fa) - Section backgrounds
- **Text**: Dark gray (#333) and medium gray (#666)

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Responsive**: Scales appropriately on all devices

### Components

- **Buttons**: Primary (teal gradient) and Secondary (white outline)
- **Cards**: White background with subtle shadows and hover effects
- **Forms**: Clean inputs with focus states and validation
- **Navigation**: Fixed header with blur effect and smooth scrolling

## 🔧 Customization

### Adding New Courses

```jsx
// In src/components/Courses.jsx
const courses = [
  {
    id: 4,
    image: "your-image-url",
    category: "New Category",
    title: "New Course Title",
    description: "Course description",
    duration: "30 hours",
    students: "1.2k",
    price: 69,
    originalPrice: 149,
  },
];
```

### Modifying Colors

```javascript
// In tailwind.config.js
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
  }
}
```

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add to `src/App.jsx`
3. Add corresponding styles in `src/index.css`

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Performance Features

- **Vite HMR** - Hot Module Replacement for fast development
- **Code Splitting** - Automatic code splitting for optimal loading
- **Optimized Images** - Responsive images with proper formats
- **Lazy Loading** - Components load as needed
- **Debounced Events** - Optimized scroll and resize handlers

## 🧪 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support or questions:

- Email: info@elearning.com
- Phone: +1 (555) 123-4567

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
