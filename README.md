# DLS Component Library Assessment

## Overview

This project is a small React and TypeScript component library foundation created for the DLS take-home assessment.

It includes a reusable Accordion component with tests covering rendering, user interaction, multiple expanded panels, single expanded panel mode, and accessibility attributes.

## Tech Stack

- React
- TypeScript
- Vite
- Vitest
- React Testing Library
- Testing Library User Event
- Testing Library Jest DOM

## Why these choices?

Vite was selected because it provides a fast and simple React TypeScript setup.

TypeScript was used to provide type safety for the reusable component API.

Vitest was selected because it integrates well with Vite and provides a fast unit testing workflow.

React Testing Library was used because it encourages testing the component from the user's perspective rather than relying on implementation details.

## Available Scripts

```bash
npm run dev
npm run test
npm run test:run
npm run build
npm run preview
```

## Accordion Usage

```tsx
import { Accordion } from './components/Accordion';

const items = [
  {
    id: 'panel-one',
    title: 'Panel one',
    content: 'Content for panel one'
  }
];

<Accordion items={items} />;
```

## Accordion Props

| Prop | Type | Default | Description |
|---|---|---|---|
| items | AccordionItem[] | Required | List of accordion panels |
| shouldAllowMultipleExpanded | boolean | true | Allows multiple panels to be expanded at the same time |

## Accessibility

The Accordion includes:

- Native button elements for interactive headers
- `aria-expanded`
- `aria-controls`
- `role="region"`
- `aria-labelledby`
- `hidden` state for collapsed panels

## Future Improvements

Given more time, I would add:

- Storybook for component documentation and visual testing
- ESLint and Prettier configuration
- GitHub Actions for CI
- Design tokens for spacing, color, and typography
- Keyboard interaction tests
- Controlled and uncontrolled Accordion variants
- Support for default expanded panels
- Package build configuration for publishing as a reusable library
