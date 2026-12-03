# David Nyarko — Executive Technical Portfolio

A modern, responsive technical portfolio showcasing my software engineering experience, technical capabilities, selected projects, and professional journey.

Built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**, this portfolio was developed by transforming an original Figma Make prototype into a structured, component-driven application with a focus on maintainability, accessibility, responsiveness, and performance.

## Overview

The portfolio serves as a central presentation of my professional background, engineering capabilities, technical projects, and experience building software solutions.

The application follows a modular architecture, with reusable UI components, dedicated page sections, and a centralized data layer that separates content from presentation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework, App Router and static generation |
| TypeScript | Strict type safety and maintainable application code |
| Tailwind CSS v4 | Utility-first styling and design system |
| Lucide React | Consistent iconography |
| React | Component-based user interface development |

## Key Features

- **Executive Profile:** Professional introduction, background, and engineering capabilities.
- **Technical Overview:** Presentation of technical skills, tools, and engineering experience.
- **Project Case Studies:** Dedicated sections showcasing selected projects, their architecture, technologies, and implementation details.
- **Responsive Design:** Layouts optimized for mobile, tablet, and desktop devices.
- **Interactive Navigation:** Side navigation, scroll tracking, and section-based navigation.
- **Centralized Content Management:** Portfolio content managed through a single typed data source.
- **Accessibility:** Semantic HTML, keyboard focus states, and reduced-motion support.
- **SEO Optimization:** Metadata configuration, Open Graph support, Twitter cards, and structured page titles.

## Architecture

The application uses a modular, component-based architecture designed to keep the codebase organized and maintainable.

```text
app/
├── layout.tsx
│   └── Root layout, metadata, and fonts
├── page.tsx
│   └── Main page composition
└── globals.css
    └── Design tokens and global styles

components/
├── layout/
│   └── SideNav, ScrollTopButton,
│       ScrollProgressBar
├── ui/
│   └── Shared UI components and primitives
├── sections/
│   └── Individual portfolio sections
└── sections/projects/
    └── Individual project case studies

lib/
├── data.ts
│   └── Centralized portfolio content
├── types.ts
│   └── Shared TypeScript interfaces
├── accent.ts
│   └── Static accent color mappings
└── sections.ts
    └── Section registry and navigation configuration
```

### Architectural Decisions

**Component-Based Structure**

The original prototype contained approximately 2,000 lines of code in a single file. It was restructured into independent components to improve separation of concerns, reusability, and maintainability.

**Centralized Data Layer**

Portfolio content, project descriptions, statistics, and contact information are maintained in `lib/data.ts`. This separates content management from UI implementation and makes updates easier.

**Type Safety**

Shared TypeScript interfaces define the structure of portfolio data and component properties, with strict mode enabled.

**Design System**

Tailwind CSS v4 and centralized CSS design tokens provide a consistent styling approach. Static accent mappings ensure compatibility with Tailwind's class detection.

## Improvements Over the Original Prototype

The application was rebuilt from the original Figma Make single-file prototype with the following improvements:

- Reorganized the codebase into modular, reusable components.
- Introduced a centralized and strongly typed content management layer.
- Replaced inline styling with Tailwind CSS utilities and CSS design tokens.
- Implemented responsive layouts across all portfolio sections.
- Improved complex architecture diagrams and multi-column layouts for smaller screens.
- Added semantic HTML and keyboard-visible focus states.
- Implemented `prefers-reduced-motion` support.
- Added SEO metadata, Open Graph tags, and Twitter card configuration.
- Replaced custom SVG icons with Lucide React.
- Removed the non-deterministic `Math.random()` QR placeholder to prevent potential server/client hydration mismatches.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate into the project directory:

```bash
cd <project-directory>
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

## Fonts

The application currently uses a system font stack to avoid external network dependencies during builds.

The global stylesheet includes guidance for optionally integrating Inter and JetBrains Mono through `next/font/google`.

## Deployment

The application can be deployed to platforms that support Next.js.

### Vercel

1. Push the project to a Git repository.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Configure the project settings if necessary.
4. Deploy the application.

### Other Hosting Platforms

Build and start the production application:

```bash
npm run build
npm run start
```

A compatible Node.js hosting environment is required.

## Project Goals

This project demonstrates my approach to building modern web applications with an emphasis on:

- Clean and maintainable architecture.
- Reusable and scalable components.
- Type-safe application development.
- Responsive user interfaces.
- Accessibility and usability.
- Production-oriented development practices.

## Author

**David Nyarko**

Software Engineer | Backend & Full-Stack Development

- GitHub: [DavidKofiNyarko](https://github.com/DavidKofiNyarko)

---

*Built to showcase engineering experience, technical projects, and a commitment to building maintainable software solutions.*
