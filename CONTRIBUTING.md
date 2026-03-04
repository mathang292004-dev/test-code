# Contributing to Think Argument

Thank you for considering contributing to this project! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and beginners
- Focus on constructive feedback
- Follow professional communication standards

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm, yarn, or pnpm
- Git
- Code editor (VS Code recommended)

### Setup Development Environment

1. **Fork and clone the repository:**

   ```bash
   git clone <your-fork-url>
   cd think-argument-fe
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   ```bash
   cp .env.example .env.local
   ```

4. **Start development server:**

   ```bash
   npm run dev
   ```

5. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Development Workflow

### Branch Naming Convention

- `feature/description` - New features
- `fix/description` - Bug fixes
- `refactor/description` - Code refactoring
- `docs/description` - Documentation updates
- `test/description` - Test additions or updates
- `chore/description` - Maintenance tasks

Example: `feature/add-user-profile`

### Commit Message Guidelines

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**

```
feat(auth): add password reset functionality

- Add forgot password form
- Implement password reset API endpoint
- Add email notification

Closes #123
```

```
fix(button): resolve loading state bug

The loading spinner wasn't showing correctly
when the button was in disabled state.
```

### Pull Request Process

1. **Create a new branch:**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes:**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

3. **Test your changes:**

   ```bash
   npm run type-check
   npm run lint
   npm run format:check
   npm run build
   ```

4. **Commit your changes:**

   ```bash
   git add .
   git commit -m "feat: your commit message"
   ```

5. **Push to your fork:**

   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request:**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template
   - Link related issues

7. **PR Review Process:**
   - Wait for maintainer review
   - Address feedback
   - Make requested changes
   - Update PR

## Code Style Guide

### TypeScript

```typescript
// ✅ Good
interface User {
  id: string;
  name: string;
  email: string;
}

export const getUser = async (id: string): Promise<User> => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// ❌ Bad
function getUser(id: any) {
  return api.get('/users/' + id).then((res) => res.data);
}
```

### React Components

```typescript
// ✅ Good
'use client';

import React from 'react';
import styles from './Component.module.scss';

interface ComponentProps {
  title: string;
  onAction: () => void;
}

export const Component: React.FC<ComponentProps> = ({ title, onAction }) => {
  return (
    <div className={styles.container}>
      <h1>{title}</h1>
      <button onClick={onAction}>Action</button>
    </div>
  );
};

// ❌ Bad
export default function Component(props) {
  return <div>{props.title}</div>;
}
```

### Redux

```typescript
// ✅ Good
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface State {
  value: number;
}

const initialState: State = {
  value: 0,
};

const slice = createSlice({
  name: 'feature',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, incrementByAmount } = slice.actions;
export default slice.reducer;
```

### Styling

```scss
// ✅ Good - SCSS Module
@use '../../styles/variables' as *;
@use '../../styles/mixins' as *;

.container {
  padding: $spacing-md;

  @include mobile {
    padding: $spacing-sm;
  }
}

.title {
  @include heading-2;
  color: $gray-900;
}
```

```tsx
// ✅ Good - Component with Tailwind
<div className="flex items-center justify-between p-4">
  <h1 className="text-2xl font-bold">Title</h1>
</div>
```

## Project Structure Guidelines

### Adding New Features

1. **Create feature folder:**

   ```
   src/features/new-feature/
   ├── components/
   ├── slices/
   ├── services/
   ├── hooks/
   └── types.ts
   ```

2. **Add Redux slice:**
   - Create slice in `slices/`
   - Add to `rootReducer.ts`

3. **Create service:**
   - API calls in `services/`
   - Use centralized Axios instance

4. **Add types:**
   - Define in `types.ts`
   - Export from feature folder

### Adding UI Components

1. **Create component file:**

   ```
   src/components/ui/NewComponent/
   ├── NewComponent.tsx
   ├── NewComponent.module.scss
   └── index.ts
   ```

2. **Component template:**

   ```typescript
   'use client';

   import React from 'react';
   import styles from './NewComponent.module.scss';

   export interface NewComponentProps {
     // props
   }

   export const NewComponent: React.FC<NewComponentProps> = (props) => {
     return <div className={styles.container}>Content</div>;
   };
   ```

3. **Export from index:**
   ```typescript
   export { NewComponent } from './NewComponent';
   export type { NewComponentProps } from './NewComponent';
   ```

## Testing Guidelines

### Writing Tests

```typescript
// TODO: Add testing framework
// Example structure:

describe('Component', () => {
  it('should render correctly', () => {
    // test
  });

  it('should handle user interaction', () => {
    // test
  });
});
```

## Documentation

- Update README.md for major changes
- Add JSDoc comments for complex functions
- Document API endpoints
- Update type definitions
- Add examples for new features

## Reporting Issues

### Bug Reports

Include:

- Clear title and description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (browser, OS, etc.)

### Feature Requests

Include:

- Clear use case
- Expected behavior
- Potential implementation approach
- Benefits to users

## Questions?

- Check existing documentation
- Search closed issues
- Ask in discussions
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing!
