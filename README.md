# Bohdan Hembatiuk - Professional CV Website

A modern, responsive CV website built with Next.js and Tailwind CSS.

## Features

- 🎨 Modern and professional design
- 📱 Fully responsive layout
- ⚡ Fast loading with Next.js
- 🎯 SEO optimized
- 📧 Contact information and social links
- 💼 Experience and skills showcase
- 🌟 Smooth animations and interactions

## Technologies Used

- **Next.js 14** - React framework for production
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **CSS Animations** - Smooth transitions and effects

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and Tailwind imports
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Main CV page
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Customization

To customize the CV content:

1. Edit personal information in `src/app/page.tsx`
2. Update contact details and social links
3. Modify the skills and experience sections
4. Customize colors in `tailwind.config.ts`
5. Add your profile photo by replacing the placeholder

## Contact Information

- **Email**: bogdangembatyuk@gmail.com
- **Telegram**: @badan_badanowycz
- **GitHub**: W1ntermann

## License

This project is open source and available under the [MIT License](LICENSE).
