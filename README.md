# PageTurners Admin Web App

A simple and professional Next.js web application for the PageTurners mobile app, featuring a landing page, support, and privacy policy pages.

## Features

- **Landing Page**: Showcases PageTurners app features and functionality
- **Support Page**: Contact information and FAQ section
- **Privacy Policy**: Comprehensive privacy policy for the app
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Professional Styling**: Clean, modern UI with consistent branding

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd PageTurnersAdmin
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
PageTurnersAdmin/
├── pages/
│   ├── _app.tsx          # App wrapper
│   ├── index.tsx         # Landing page
│   ├── support.tsx       # Support page
│   └── privacy.tsx       # Privacy policy page
├── styles/
│   ├── globals.css       # Global styles
│   ├── Home.module.css   # Landing page styles
│   ├── Support.module.css # Support page styles
│   └── Privacy.module.css # Privacy page styles
├── package.json
├── tsconfig.json
└── next.config.js
```

## Pages

### Landing Page (/)
- Hero section with app introduction
- Feature showcase grid
- Call-to-action section
- Navigation to other pages

### Support Page (/support)
- Contact email: aprameyakannan@gmail.com
- FAQ section with common questions
- Response time information

### Privacy Policy (/privacy)
- Comprehensive privacy policy
- Data collection and usage information
- User rights and contact information

## Deployment

The app can be deployed to any platform that supports Next.js:

- **Vercel** (recommended): Connect your GitHub repository
- **Netlify**: Build command: `npm run build`, Publish directory: `.next`
- **AWS Amplify**: Connect your repository and configure build settings

## Contact

For support or questions, please contact: aprameyakannan@gmail.com
