# 🚀 Cyberpunk Progress Board

A futuristic, cyberpunk-themed DSA (Data Structures & Algorithms) question tracker with a sleek glassmorphic UI. Track your coding progress, star important questions, and take notes—all in a visually stunning interface.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-5.4.19-646cff.svg)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38bdf8.svg)

## ✨ Features

- **📊 Progress Tracking**: Visual progress indicators showing completion percentage
- **⭐ Star Questions**: Mark important questions for quick access
- **📝 Note Taking**: Add, edit, and delete notes for each question with markdown support
- **🔍 Real-time Search**: Filter questions instantly as you type
- **🎨 Glassmorphic UI**: Modern cyberpunk-themed design with smooth animations
- **📱 Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **🌙 Dark Mode Ready**: Built with a dark-first design approach
- **⚡ Lightning Fast**: Powered by Vite for instant hot module replacement

## 🛠️ Tech Stack

### Core Framework
- **React 18.3.1** - UI library for building interactive interfaces
- **Vite 5.4.19** - Next-generation frontend build tool
- **React Router DOM 6.30.1** - Client-side routing

### Styling & UI
- **TailwindCSS 3.4.17** - Utility-first CSS framework
- **Framer Motion 12.25.0** - Animation library for smooth transitions
- **Radix UI** - Unstyled, accessible component primitives
  - Dialog, Tooltip, Checkbox, Tabs, and 20+ other components
- **Lucide React** - Beautiful, consistent icon set
- **class-variance-authority** - Type-safe variant management
- **tailwind-merge** - Intelligent Tailwind class merging
- **tailwindcss-animate** - Animation utilities

### State Management & Data
- **TanStack Query (React Query) 5.83.0** - Powerful async state management
- **React Hook Form 7.61.1** - Performant form handling
- **Zod 3.25.76** - TypeScript-first schema validation

### Additional Features
- **canvas-confetti** - Celebration effects
- **Sonner** - Toast notifications
- **next-themes** - Theme management
- **date-fns** - Modern date utility library

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - Automatic vendor prefixing
- **@vitejs/plugin-react-swc** - Fast React refresh with SWC

## 📦 Installation

### Prerequisites
- Node.js 16+ or Bun
- npm, yarn, or bun package manager

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cyberpunk-progress-board
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

## 🚀 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 8080 |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint for code quality |

## 📁 Project Structure

```
cyberpunk-progress-board/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── dsa-tracker/   # Main tracker components
│   │   │   ├── DSATracker.jsx      # Main tracker container
│   │   │   ├── QuestionRow.jsx     # Individual question row
│   │   │   ├── ControlBar.jsx      # Search and controls
│   │   │   ├── NoteModal.jsx       # Note editing modal
│   │   │   ├── GlowCheckbox.jsx    # Custom checkbox
│   │   │   ├── LinkIcons.jsx       # Question link icons
│   │   │   └── data.js             # Questions data
│   │   ├── ui/            # Reusable UI components (shadcn/ui)
│   │   └── NavLink.jsx    # Navigation link component
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── pages/             # Page components
│   │   ├── Index.jsx      # Home page
│   │   └── NotFound.jsx   # 404 page
│   ├── App.jsx            # Root application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── eslint.config.js       # ESLint configuration
└── package.json           # Project dependencies
```

## 🎨 Key Components

### DSATracker
The main component that orchestrates the entire tracker functionality:
- Manages state for solved questions, starred items, and notes
- Handles search filtering
- Coordinates between child components

### QuestionRow
Individual question display with:
- Checkbox for marking as solved
- Question title and ID
- External links (LeetCode, YouTube, etc.)
- Star toggle
- Note indicator and editor

### NoteModal
Full-featured note editor with:
- Markdown support
- Auto-save functionality
- Delete confirmation
- Timestamp tracking

### ControlBar
Search and statistics display:
- Real-time question filtering
- Progress visualization
- Quick stats overview

## 🎯 Features in Detail

### Progress Tracking
- Automatic calculation of completion percentage
- Visual progress indicators
- Persistent state (can be extended with localStorage)

### Question Management
- Comprehensive DSA question database
- External resource links (LeetCode, YouTube, Articles)
- Difficulty indicators
- Topic categorization

### Note System
- Rich text note editor
- Per-question notes
- Last updated timestamps
- Easy note deletion

### Search & Filter
- Instant search across question titles
- Case-insensitive matching
- Real-time results

## 🎨 Customization

### Adding Questions
Edit `src/components/dsa-tracker/data.js`:

```javascript
export const questions = [
  {
    id: 1,
    title: "Your Question Title",
    links: {
      leetcode: "https://leetcode.com/problems/...",
      youtube: "https://youtube.com/...",
      article: "https://..."
    }
  },
  // ... more questions
];
```

### Styling
- Global styles: `src/index.css`
- Tailwind config: `tailwind.config.js`
- Component-specific styles: Use Tailwind utility classes

### Theme Colors
Modify `tailwind.config.js` to customize the cyberpunk color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: "hsl(var(--primary))",
      // ... customize colors
    }
  }
}
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ and ⚡ by the cyberpunk coding community**
