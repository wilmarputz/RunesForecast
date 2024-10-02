# Runes Forecast Style Reference

This document serves as a comprehensive guide to the styles, components, and design decisions used in the Runes Forecast project. Use this as a reference when continuing development to maintain consistency across the application.

## Color Scheme

The project uses a dynamic color scheme that supports both light and dark modes. Colors are defined using CSS variables for easy theming.

### Light Mode

- Background: White (`#FFFFFF`)
- Foreground (Text): Very dark blue (`#020817`)
- Muted Background: Light gray (`#F1F5F9`)
- Muted Foreground: Gray (`#64748B`)
- Card Background: White (`#FFFFFF`)
- Card Foreground: Very dark blue (`#020817`)
- Border: Light gray (`#E2E8F0`)
- Input: Light gray (`#E2E8F0`)
- Primary: Dark blue (`#0F172A`)
- Primary Foreground: Very light gray (`#F8FAFC`)
- Secondary: Light gray (`#F1F5F9`)
- Secondary Foreground: Very dark blue (`#0F172A`)
- Accent: Light gray (`#F1F5F9`)
- Accent Foreground: Very dark blue (`#0F172A`)
- Destructive: Red (`#EF4444`)
- Destructive Foreground: Very light gray (`#F8FAFC`)
- Ring: Gray (`#94A3B8`)

### Dark Mode

- Background: Very dark blue (`#020817`)
- Foreground (Text): Very light gray (`#F8FAFC`)
- Muted Background: Dark gray (`#1E293B`)
- Muted Foreground: Light gray (`#94A3B8`)
- Card Background: Very dark blue (`#020817`)
- Card Foreground: Very light gray (`#F8FAFC`)
- Border: Dark gray (`#1E293B`)
- Input: Dark gray (`#1E293B`)
- Primary: Very light gray (`#F8FAFC`)
- Primary Foreground: Very dark blue (`#0F172A`)
- Secondary: Dark gray (`#1E293B`)
- Secondary Foreground: Very light gray (`#F8FAFC`)
- Accent: Dark gray (`#1E293B`)
- Accent Foreground: Very light gray (`#F8FAFC`)
- Destructive: Dark red (`#7F1D1D`)
- Destructive Foreground: Light pink (`#FEE2E2`)
- Ring: Dark gray (`#1E293B`)

## Typography

- Font Family: Inter (sans-serif)
- Base Font Size: 16px
- Heading Sizes:
  - h1: 2.25rem (36px)
  - h2: 1.875rem (30px)
  - h3: 1.5rem (24px)
  - h4: 1.25rem (20px)
- Font Weights:
  - Normal: 400
  - Medium: 500
  - Semibold: 600
  - Bold: 700

## Components

### Layout

- Main container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Section spacing: `my-8` or `my-12` for larger sections

### Cards

- Base styles: `bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow`
- Card title: `text-xl font-semibold mb-3 text-gray-900 dark:text-white`
- Card content: `space-y-2`

### Buttons

- Primary: `bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors`
- Secondary: `bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors`
- Icon button: `p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 transition-colors duration-300`

### Forms

- Input: `w-full p-3 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-800 dark:text-white border-gray-300 dark:border-gray-600`
- Label: `block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1`
- Error message: `mt-2 text-red-500 text-sm`

### Modal

- Overlay: `fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50`
- Modal container: `bg-white dark:bg-gray-800 rounded-lg p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto`
- Modal title: `text-2xl font-bold text-gray-900 dark:text-white mb-4`

### Icons

- Use Lucide React icons
- Size: 20px for most use cases, 24px for larger buttons or headings
- Color: Inherit from text color or specify using Tailwind classes (e.g., `text-gray-500`)

## Design Patterns

1. Responsive Design:
   - Use Tailwind's responsive prefixes (sm:, md:, lg:, xl:) for adaptive layouts
   - Mobile-first approach: Start with mobile styles, then add larger screen styles

2. Dark Mode:
   - Use `dark:` prefix for dark mode specific styles
   - Ensure all components have both light and dark mode styles

3. Accessibility:
   - Use semantic HTML elements (e.g., `<button>`, `<nav>`, `<main>`)
   - Provide appropriate ARIA labels for interactive elements
   - Ensure sufficient color contrast ratios

4. Animations and Transitions:
   - Use `transition-` classes for smooth state changes
   - Keep animations subtle and purposeful

5. Naming Conventions:
   - Use kebab-case for custom CSS classes
   - Use PascalCase for component names
   - Use camelCase for variable and function names

6. Code Organization:
   - Group related components in folders
   - Use index.ts files for cleaner imports
   - Keep components small and focused on a single responsibility

7. State Management:
   - Use React hooks (useState, useEffect) for local state
   - Consider using Context API for global state if needed

8. Error Handling:
   - Provide user-friendly error messages
   - Use try-catch blocks for async operations

9. Performance:
   - Lazy load components when possible
   - Use memoization (useMemo, useCallback) for expensive computations

10. Testing:
    - Write unit tests for utility functions
    - Write integration tests for key user flows
    - Use React Testing Library for component tests

Remember to update this style reference as the project evolves and new design decisions are made.