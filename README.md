# Product Management System

A modern, responsive product management application built with React 19, TypeScript, and Vite. This application provides a complete CRUD interface for managing products with a clean, professional UI powered by shadcn/ui components.

## 🚀 Features

### Product Management
- **Product Listing**: View all products in a sortable, searchable data table
- **Create Products**: Add new products with comprehensive form validation
- **Edit Products**: Update existing product information
- **Delete Products**: Remove products with confirmation dialog
- **Product Search**: Real-time search functionality
- **Category Filtering**: Filter products by categories
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### UI/UX Features
- **Modern Design**: Clean, professional interface using shadcn/ui components
- **Dark/Light Theme**: Theme switching support with next-themes
- **Interactive Tables**: Sortable columns, row selection, and pagination
- **Form Validation**: Comprehensive validation using Zod and React Hook Form
- **Loading States**: Proper loading indicators and disabled states
- **Confirmation Dialogs**: Safe delete operations with confirmation prompts
- **Breadcrumb Navigation**: Clear navigation hierarchy
- **Responsive Layout**: Mobile-first design approach

### Technical Features
- **Type Safety**: Full TypeScript implementation
- **State Management**: TanStack Query for server state management
- **Form Handling**: React Hook Form with Zod validation
- **Routing**: React Router v7 for navigation
- **API Integration**: Axios for HTTP requests
- **Component Library**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS v4 with custom design system

## 🛠️ Tech Stack

### Core
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server

### UI & Styling
- **shadcn/ui** - High-quality component library
- **Radix UI** - Accessible component primitives
- **Tailwind CSS v4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **next-themes** - Theme management

### State & Data
- **TanStack Query** - Server state management
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Axios** - HTTP client

### Routing & Navigation
- **React Router v7** - Client-side routing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd product-listing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── api/                    # API layer
│   ├── axios.ts           # Axios configuration
│   ├── product.api.ts     # Product API endpoints
│   └── category.api.ts    # Category API endpoints
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   └── ...               # Custom components
├── hooks/                # Custom React hooks
│   ├── use-products.ts   # Product data hooks
│   └── use-categories.ts # Category data hooks
├── layouts/              # Layout components
├── lib/                  # Utility functions
│   ├── utils.ts         # General utilities
│   └── route.ts         # Route constants
├── pages/               # Page components
│   └── product/         # Product management pages
│       ├── index.tsx    # Product listing
│       ├── create.tsx   # Create product
│       ├── update.tsx   # Edit product
│       └── components/  # Product-specific components
├── types/               # TypeScript type definitions
│   ├── product.ts      # Product types
│   └── category.ts     # Category types
└── App.tsx             # Main app component
```

## 🔧 Configuration

### Path Aliases
The project uses TypeScript path mapping for clean imports:
```typescript
// Instead of: import { Button } from '../../../components/ui/button'
import { Button } from '@/components/ui/button'
```

### API Configuration
Update the API base URL in `src/api/axios.ts`:
```typescript
export const api = axios.create({
  baseURL: 'your-api-endpoint'
});
```

## 🎨 UI Components

This project uses shadcn/ui components which provide:
- **Accessibility**: WCAG compliant components
- **Customization**: Easy theming and styling
- **Consistency**: Unified design system
- **Quality**: Production-ready components

Key components used:
- Data Tables with sorting and selection
- Form inputs with validation
- Alert dialogs for confirmations
- Navigation components
- Loading states and skeletons

## 📱 Responsive Design

The application is built with a mobile-first approach:
- **Mobile**: Optimized for touch interactions
- **Tablet**: Adaptive layouts for medium screens
- **Desktop**: Full-featured interface with advanced interactions

## 🔒 Type Safety

Full TypeScript implementation ensures:
- **Compile-time error checking**
- **IntelliSense support**
- **Refactoring safety**
- **API contract enforcement**

## 🚀 Performance

Optimizations included:
- **Code splitting** with React Router
- **Lazy loading** of components
- **Optimistic updates** with TanStack Query
- **Efficient re-renders** with proper memoization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the excellent component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [TanStack Query](https://tanstack.com/query) for powerful data fetching
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
