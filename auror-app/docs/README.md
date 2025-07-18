# Auror App Documentation

This documentation folder contains comprehensive information about the Auror App project, including architecture, configuration, and development workflows.

## 📁 Documentation Structure

- **[Project Overview](./project-overview.md)** - High-level project architecture and technology stack
- **[Storybook Configuration](./storybook-setup.md)** - Storybook integration and configuration details
- **[App Structure](./app-structure.md)** - Application structure, layouts, and components
- **[Development Workflow](./development-workflow.md)** - Development setup and workflow guidelines

## 🚀 Quick Start

1. **Install dependencies**: `npm install`
2. **Development server**: `npm run dev`
3. **Storybook**: `npm run storybook`
4. **Build**: `npm run build`

## 📋 Project Status

Current implementation includes:
- ✅ Nuxt 4 setup with TypeScript
- ✅ Tailwind CSS integration
- ✅ Storybook configuration
- ✅ Layout structure
- ✅ Icon and font management
- ✅ Development tooling (Prettier, ESLint)

## 🔧 Technology Stack

- **Framework**: Nuxt 4
- **Styling**: Tailwind CSS
- **UI Documentation**: Storybook
- **Icons**: Nuxt Icon
- **Fonts**: Nuxt Fonts (Google Fonts)
- **Development**: TypeScript, Prettier

## 📊 Architecture Overview

```mermaid
graph TB
    A[Nuxt 4 App] --> B[App Structure]
    B --> C[Pages]
    B --> D[Layouts]
    B --> E[Components]
    
    F[Storybook] --> E
    G[Tailwind CSS] --> E
    G --> D
    G --> C
    
    H[Nuxt Modules] --> I[Tailwind CSS]
    H --> J[Storybook]
    H --> K[Icon]
    H --> L[Fonts]
```

For detailed information, please refer to the individual documentation files.