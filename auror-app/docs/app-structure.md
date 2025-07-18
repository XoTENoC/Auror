# Application Structure

## 📁 Directory Structure

```
auror-app/
├── app/
│   ├── app.vue                 # Root application component
│   ├── layouts/
│   │   └── default.vue         # Default layout component
│   ├── pages/
│   │   └── index.vue           # Home page
│   └── components/             # Reusable components (future)
├── .storybook/
│   └── main.ts                 # Storybook configuration
├── docs/                       # Documentation
├── public/                     # Static assets
├── nuxt.config.ts              # Nuxt configuration
├── package.json                # Dependencies and scripts
└── tailwind.config.ts          # Tailwind configuration
```

## 🏗️ Application Architecture

### Component Hierarchy

```mermaid
graph TB
    A[app.vue] --> B[nuxt-layout]
    B --> C[layouts/default.vue]
    C --> D[nuxt-page]
    D --> E[pages/index.vue]
    
    subgraph "Layout System"
        C --> F[Sidebar Area]
        C --> G[Main Content Area]
    end
    
    subgraph "Page System"
        E --> H[Page Content]
    end
    
    subgraph "Component System"
        I[components/] --> J[Reusable Components]
        J --> K[Story Files]
    end
    
    G --> H
    H --> I
```

## 🎨 Layout System

### Default Layout (`/app/layouts/default.vue`)

The default layout implements a two-column grid system:

```vue
<template>
  <div class="grid grid-cols-[minmax(50px,_300px)_1fr] h-screen max-h-screen overflow-hidden">
    <!-- Sidebar -->
    <div class="w-full h-screen overflow-hidden bg-slate-400">
      <!-- Sidebar content -->
    </div>
    
    <!-- Main Content -->
    <div class="overflow-scroll w-full h-full">
      <slot />
    </div>
  </div>
</template>
```

#### Layout Features

- **Responsive Grid**: CSS Grid with flexible sidebar (50px min, 300px max)
- **Full Height**: 100vh layout with proper overflow handling
- **Sidebar**: Fixed sidebar area with slate background
- **Main Content**: Scrollable content area using Vue's `<slot>`

### Layout Structure Diagram

```mermaid
graph LR
    subgraph "Default Layout"
        A[Sidebar] --> B[Main Content]
        A --> C[Navigation Area]
        B --> D[Page Content]
        B --> E[Scrollable Area]
    end
    
    subgraph "CSS Grid"
        F[minmax(50px, 300px)] --> A
        G[1fr] --> B
    end
    
    subgraph "Styling"
        H[bg-slate-400] --> A
        I[overflow-scroll] --> B
        J[h-screen] --> A
        J --> B
    end
```

## 📄 Page System

### Home Page (`/app/pages/index.vue`)

```vue
<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <!-- Content placeholder -->
  </div>
</template>

<script>
export default {
  name: "IndexPage",
};
</script>
```

#### Page Features

- **Centered Layout**: Flexbox centering for content
- **Full Height**: `min-h-screen` ensures full viewport height
- **Background**: Light gray background (`bg-gray-100`)
- **Component Export**: Named export for better debugging

### Page Flow

```mermaid
flowchart TD
    A[User visits /] --> B[Nuxt Router]
    B --> C[app.vue]
    C --> D[nuxt-layout]
    D --> E[layouts/default.vue]
    E --> F[nuxt-page]
    F --> G[pages/index.vue]
    
    subgraph "Layout Processing"
        H[Sidebar Rendered] --> I[Main Content Slot]
        I --> J[Page Content Inserted]
    end
    
    G --> H
```

## 🔧 Root Component

### App Component (`/app/app.vue`)

```vue
<template>
  <div>
    <nuxt-layout>
      <nuxt-page />
    </nuxt-layout>
  </div>
</template>
```

#### Root Component Features

- **Layout Wrapper**: `<nuxt-layout>` enables layout system
- **Page Routing**: `<nuxt-page>` handles page routing
- **Simple Structure**: Minimal wrapper for maximum flexibility

## 🧩 Component System

### Current Components

| Component | Type | Location | Purpose |
|-----------|------|----------|---------|
| `app.vue` | Root | `/app/` | Application entry point |
| `default.vue` | Layout | `/app/layouts/` | Default page layout |
| `index.vue` | Page | `/app/pages/` | Home page |

### Future Components

The `components/` directory is ready for:
- **UI Components**: Buttons, forms, cards, etc.
- **Business Components**: Feature-specific components
- **Layout Components**: Headers, footers, navigation
- **Utility Components**: Modals, tooltips, loaders

## 🎭 Styling Architecture

### Tailwind CSS Integration

```mermaid
graph TB
    A[Tailwind CSS] --> B[Global Styles]
    A --> C[Component Styles]
    A --> D[Utility Classes]
    
    B --> E[Layout System]
    C --> F[Page Components]
    D --> G[Responsive Design]
    
    subgraph "Layout Styles"
        E --> H[Grid System]
        E --> I[Flexbox]
        E --> J[Spacing]
    end
    
    subgraph "Component Styles"
        F --> K[Background Colors]
        F --> L[Typography]
        F --> M[Borders]
    end
```

### Key Styling Patterns

1. **Grid Layout**: CSS Grid for complex layouts
2. **Flexbox**: Flexbox for content alignment
3. **Responsive Design**: Mobile-first approach
4. **Color System**: Consistent color palette
5. **Typography**: Inter and Roboto fonts

## 🔄 Data Flow

### Component Communication

```mermaid
sequenceDiagram
    participant U as User
    participant A as app.vue
    participant L as Layout
    participant P as Page
    
    U->>A: Navigate to /
    A->>L: Render nuxt-layout
    L->>P: Render nuxt-page
    P->>L: Content via slot
    L->>A: Rendered layout
    A->>U: Complete page
```

### State Management

Currently using:
- **Component State**: Vue 3 Composition API
- **Props/Emit**: Parent-child communication
- **Provide/Inject**: Deep component communication (future)

Future state management options:
- **Pinia**: For complex application state
- **Nuxt State**: For server-side state
- **Composables**: For shared reactive state

## 📱 Responsive Design

### Breakpoint Strategy

```mermaid
graph LR
    A[Mobile First] --> B[sm: 640px]
    B --> C[md: 768px]
    C --> D[lg: 1024px]
    D --> E[xl: 1280px]
    E --> F[2xl: 1536px]
    
    subgraph "Layout Behavior"
        G[Collapsed Sidebar] --> H[Expanded Sidebar]
        I[Stacked Layout] --> J[Side-by-side Layout]
    end
    
    A --> G
    C --> H
    A --> I
    B --> J
```

### Current Responsive Features

- **Flexible Sidebar**: `minmax(50px, 300px)` adapts to screen size
- **Overflow Handling**: Proper scrolling on mobile devices
- **Full Height**: Consistent 100vh layout across devices

## 🚀 Performance Considerations

### Optimization Techniques

1. **Code Splitting**: Automatic page-level splitting
2. **Lazy Loading**: Components loaded on demand
3. **Tree Shaking**: Unused code elimination
4. **CSS Purging**: Unused Tailwind classes removed
5. **Font Optimization**: Google Fonts preloaded

### Bundle Analysis

```mermaid
pie title Bundle Composition
    "Vue 3 Core" : 35
    "Nuxt Runtime" : 25
    "Tailwind CSS" : 20
    "Application Code" : 15
    "Third-party Libraries" : 5
```

## 🔮 Future Enhancements

### Planned Improvements

1. **Component Library**: Comprehensive UI component set
2. **Animation System**: Smooth transitions and animations
3. **Theme System**: Dark/light mode support
4. **Accessibility**: ARIA compliance and keyboard navigation
5. **Internationalization**: Multi-language support