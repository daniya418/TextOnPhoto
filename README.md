# Text on Photo - Multi-language Text Editor

A powerful React + TypeScript application that allows users to add stylish text to photos with comprehensive multilingual support including RTL (Right-to-Left) languages.

## 🌟 Features

- **Multi-language Support**: English, Sinhala, Tamil, Hindi, Arabic, and any Unicode language
- **RTL Support**: Automatic detection and proper rendering for Arabic and other RTL languages
- **Google Fonts Integration**: Dynamic font loading using WebFont Loader
- **Advanced Text Styling**:
  - Font family, size, weight, and style customization
  - Text color and stroke with color picker
  - Drop shadow with adjustable blur, offset, and color
  - Text alignment (left, center, right)
  - Text decorations (bold, italic, underline)
- **Interactive Canvas**: 
  - Drag, resize, and rotate text elements
  - Real-time text editing
  - Multiple text objects support
- **Background Images**: Upload and use custom background images
- **Export Options**: Save your creations as PNG or JPG files
- **Responsive Design**: Modern UI with TailwindCSS

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── CanvasEditor.tsx    # Fabric.js-powered canvas component
│   ├── ImageUploader.tsx   # Background image upload component
│   └── Toolbar.tsx         # Text customization controls
├── types/
│   └── index.ts           # TypeScript type definitions
├── utils/
│   └── fontLoader.ts      # Google Fonts loading utility
└── App.tsx                # Main application component
```

## 📦 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Components**: Ant Design (antd)
- **Canvas**: Fabric.js v5
- **Font Loading**: WebFont Loader
- **File Export**: file-saver
- **Icons**: Ant Design Icons

## 🌍 Supported Languages

The application includes pre-configured font support for:

- **English**: Inter, Poppins, Roboto, Open Sans, Playfair Display
- **Sinhala**: Noto Sans Sinhala, Noto Serif Sinhala
- **Tamil**: Noto Sans Tamil, Noto Serif Tamil, Mukti
- **Hindi**: Noto Sans Devanagari, Noto Serif Devanagari, Mukti
- **Arabic**: Noto Sans Arabic, Noto Serif Arabic, Amiri (RTL support)

## ✨ How to Use

1. **Upload Background Image**: Click on the upload area or drag & drop an image
2. **Add Text**: Click the "Add Text" button to create a new text element
3. **Customize Text**: Use the toolbar to change fonts, colors, size, and effects
4. **Position Text**: Drag text around the canvas, resize using corner handles
5. **Export**: Choose PNG or JPG format to download your creation

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎨 Customization

### Adding New Languages

1. Add language fonts to `src/types/index.ts` in the `LANGUAGE_FONTS` object
2. Update the `detectLanguage` function to recognize the new language's Unicode range
3. Add RTL support if needed in the `isRTLLanguage` function

### Adding New Fonts

1. Update the font configuration in `LANGUAGE_FONTS`
2. Ensure the fonts are available on Google Fonts
3. The app will automatically load them via WebFont Loader

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

Made with ❤️ using React, TypeScript, and modern web technologies.
