# Project Overview

## 🎯 Project Description

Auror App is a modern web application built with Nuxt 4, featuring a component-driven architecture with Storybook integration for UI documentation and development.

## 🏗️ Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend Application"
        A[Nuxt 4 App] --> B[Vue 3 Components]
        A --> C[Tailwind CSS]
        A --> D[TypeScript]
    end
    
    subgraph "Development Tools"
        E[Storybook] --> B
        F[Vite] --> A
        G[Prettier] --> A
    end
    
    subgraph "Asset Management"
        H[Nuxt Icon] --> B
        I[Nuxt Fonts] --> C
    end
    
    subgraph "Build Process"
        J[TypeScript Compiler] --> A
        K[Vite Bundler] --> A
        L[Tailwind PostCSS] --> C
    end
```

### Technology Stack

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **Framework** | Nuxt 4 | ^4.0.0 | Full-stack Vue framework |
| **Frontend** | Vue 3 | ^3.5.17 | Progressive JavaScript framework |
| **Styling** | Tailwind CSS | ~3.4.17 | Utility-first CSS framework |
| **UI Documentation** | Storybook | ^9.0.5 | Component documentation and testing |
| **Icons** | Nuxt Icon | ^1.15.0 | Icon management system |
| **Fonts** | Nuxt Fonts | ^0.11.4 | Font optimization and loading |
| **Language** | TypeScript | Latest | Type-safe JavaScript |
| **Build Tool** | Vite | ^7.0.5 | Fast build tool and dev server |

## 📦 Package Structure

```mermaid
graph LR
    A[auror-app/] --> B[app/]
    A --> C[.storybook/]
    A --> D[docs/]
    A --> E[public/]
    A --> F[nuxt.config.ts]
    A --> G[package.json]
    A --> H[tailwind.config.ts]
    
    B --> I[pages/]
    B --> J[layouts/]
    B --> K[components/]
    B --> L[app.vue]
    
    C --> M[main.ts]
```

## 🔧 Configuration Files

### Core Configuration

- **`nuxt.config.ts`**: Main Nuxt configuration
- **`package.json`**: Dependencies and scripts
- **`tailwind.config.ts`**: Tailwind CSS configuration
- **`.storybook/main.ts`**: Storybook configuration

### Development Configuration

- **`.prettierrc`**: Code formatting rules
- **`tsconfig.json`**: TypeScript configuration (auto-generated)

## 🎨 Design System

The application uses a design system built on:

- **Tailwind CSS**: Utility-first styling approach
- **Google Fonts**: Inter and Roboto font families
- **Iconify**: Comprehensive icon library
- **Component Library**: Vue 3 components documented in Storybook

## 📱 Application Structure

```mermaid
graph TB
    subgraph "App Root"
        A[app.vue] --> B[nuxt-layout]
        B --> C[nuxt-page]
    end
    
    subgraph "Layout System"
        D[layouts/default.vue] --> E[Page Content]
    end
    
    subgraph "Page System"
        F[pages/index.vue] --> G[Home Page]
    end
    
    subgraph "Component System"
        H[components/] --> I[Reusable Components]
        I --> J[Storybook Stories]
    end
    
    B --> D
    C --> F
    E --> H
```

## 🚀 Development Workflow

### Local Development

1. **Start development server**: `npm run dev`
2. **Start Storybook**: `npm run storybook`
3. **Build for production**: `npm run build`

### Code Quality

- **Prettier**: Automatic code formatting
- **TypeScript**: Type checking and IntelliSense
- **Nuxt DevTools**: Development debugging tools

## 🔮 Future Enhancements

Potential areas for expansion:

- **Testing**: Vitest integration for unit testing
- **E2E Testing**: Playwright for end-to-end testing
- **State Management**: Pinia for complex state management
- **API Integration**: Server-side API routes
- **PWA Features**: Service workers and offline support
- **Internationalization**: Vue i18n for multi-language support