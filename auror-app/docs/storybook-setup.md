# Storybook Configuration

## 📖 Overview

Storybook is configured for Vue 3 with Vite integration, providing a development environment for building and testing UI components in isolation.

## 🔧 Configuration

### Main Configuration (`/.storybook/main.ts`)

```typescript
import type { StorybookConfig } from "@storybook/vue3-vite"

const config: StorybookConfig = {
	stories: [
		'../app/**/*.stories.@(js|jsx|ts|tsx|mdx)',
	],
	addons: [
	],
	framework: {
		name: '@storybook/vue3-vite',
		options: {
			docgen: 'vue-component-meta'
		},
	},
	viteFinal: async (config) => {
		// Add Nuxt 4 compatible aliases
		config.resolve = config.resolve || {}
		config.resolve.alias = {
			...config.resolve.alias,
			'~': process.cwd(),
			'@': process.cwd(),
			'~~': process.cwd(),
			'@@': process.cwd()
		}
		
		return config
	},
}
```

### Key Features

- **Vue 3 Support**: Full Vue 3 compatibility with Composition API
- **Vite Integration**: Fast HMR and build performance
- **TypeScript**: Full TypeScript support
- **Nuxt Aliases**: Path aliases matching Nuxt conventions
- **Story Detection**: Automatic story discovery across app structure

## 📁 Story Structure

```mermaid
graph TB
    A[.storybook/] --> B[main.ts]
    
    C[app/] --> D[components/]
    C --> E[layouts/]
    C --> F[pages/]
    
    D --> G[*.stories.ts]
    E --> H[*.stories.ts]
    F --> I[*.stories.ts]
    
    G --> J[Storybook UI]
    H --> J
    I --> J
```

### Story File Patterns

Storybook automatically detects story files with these patterns:
- `../app/**/*.stories.@(js|jsx|ts|tsx|mdx)`

## 🚀 Usage

### Starting Storybook

```bash
# Development server
npm run storybook

# Build static Storybook
npm run build-storybook
```

### Creating Stories

Basic story structure for Vue components:

```typescript
// Component.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import MyComponent from './MyComponent.vue'

const meta: Meta<typeof MyComponent> = {
  title: 'Components/MyComponent',
  component: MyComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    // Component props
  },
}
```

## 🔌 Nuxt Integration

### Module Configuration

In `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/storybook',
    // ... other modules
  ],
  storybook: {
    url: 'http://localhost:6006',
    storybookRoute: '/__storybook__',
    port: 6006,
  },
})
```

### Path Resolution

Storybook is configured to use the same path aliases as Nuxt:

```mermaid
graph LR
    A[Nuxt Aliases] --> B[~ = root]
    A --> C[@ = root]
    A --> D[~~ = root]
    A --> E[@@ = root]
    
    F[Storybook Config] --> G[Vite Final]
    G --> H[Resolve Aliases]
    H --> B
    H --> C
    H --> D
    H --> E
```

## 🎨 Styling Integration

### Tailwind CSS Support

Storybook automatically inherits Tailwind CSS configuration:
- All Tailwind utilities available in stories
- Custom Tailwind configuration respected
- PostCSS processing included

### Font Integration

Google Fonts (Inter, Roboto) are automatically loaded:
- Font families available in Storybook preview
- Font weights (400, 500, 600, 700) pre-loaded
- Consistent typography across development and Storybook

## 📦 Dependencies

### Core Dependencies

```json
{
  "devDependencies": {
    "@nuxtjs/storybook": "^8.4.1",
    "@storybook/vue3-vite": "^9.0.5",
    "storybook": "^9.0.5"
  }
}
```

### Peer Dependencies

- Vue 3 (^3.5.17)
- Vite (^7.0.5)
- TypeScript (latest)

## 🔧 Advanced Configuration

### Custom Vite Configuration

The `viteFinal` function allows customization of Vite configuration:

```typescript
viteFinal: async (config) => {
  // Add custom Vite plugins
  config.plugins = config.plugins || []
  config.plugins.push(/* custom plugin */)
  
  // Modify resolve configuration
  config.resolve = config.resolve || {}
  config.resolve.alias = {
    ...config.resolve.alias,
    // Custom aliases
  }
  
  return config
}
```

### Environment Variables

Storybook respects Nuxt environment variables:
- `.env` files automatically loaded
- `NUXT_` prefixed variables available
- Runtime config accessible

## 🐛 Troubleshooting

### Common Issues

1. **Import Resolution**: Ensure aliases are properly configured
2. **TypeScript Errors**: Check `tsconfig.json` includes Storybook files
3. **Missing Styles**: Verify Tailwind CSS import in preview
4. **Component Not Found**: Check story file patterns in `main.ts`

### Debug Mode

Enable Storybook debug mode:

```bash
DEBUG=storybook:* npm run storybook
```

## 📈 Performance Optimization

### Build Performance

- **Vite**: Fast bundling with HMR
- **Tree Shaking**: Unused code elimination
- **Code Splitting**: Automatic chunk splitting

### Development Performance

- **Fast Refresh**: Instant component updates
- **Lazy Loading**: Stories loaded on demand
- **Caching**: Efficient build caching