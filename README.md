
# Responsive FAQ Accordion Component

A modern, responsive and accessible FAQ accordion component built using React.js and CSS, designed for corporate and IT service websites.

## Project Overview

This project provides a reusable FAQ component with a professional two-column layout, smooth animations, configurable accordion behaviour and responsive design across desktop, tablet and mobile devices.

The implementation focuses on modular architecture, accessibility, maintainability and user experience.

## Key Features

- Modern corporate UI design
- Responsive desktop, tablet and mobile layouts
- Smooth expand and collapse animations
- Dynamic plus and minus indicators
- Single and multiple accordion expansion modes
- Configurable default expanded question
- Reusable and modular React components
- Data-driven FAQ rendering
- Keyboard navigation support
- Accessible ARIA attributes
- Visible keyboard focus indicators
- Reduced-motion accessibility support
- No external UI libraries required

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based UI development |
| JavaScript | Application logic and state management |
| CSS3 | Styling, responsiveness and animations |
| Vite | Development and production build |
| ESLint | Code quality and static analysis |

## Project Structure

```text
faq-component/
├── src/
│   ├── components/
│   │   └── FAQ/
│   │       ├── FAQ.jsx
│   │       ├── FAQItem.jsx
│   │       └── FAQ.css
│   ├── data/
│   │   └── faqData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── screenshots/
│   ├── desktop.png
│   └── mobile.png
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## Component Architecture

### FAQ.jsx

- Manages accordion state using React Hooks.
- Controls single and multiple expansion modes.
- Accepts configurable properties.
- Renders FAQ items dynamically.

### FAQItem.jsx

- Renders individual questions and answers.
- Handles accessible interaction controls.
- Displays dynamic plus and minus indicators.
- Uses unique IDs for accessible element associations.

### FAQ.css

- Implements responsive layouts.
- Handles transitions and animations.
- Provides consistent styling using CSS variables.
- Supports reduced-motion preferences.

### faqData.js

- Stores FAQ content separately from UI logic.
- Allows easy addition, removal and modification of questions.

## Installation and Setup

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Component Usage

```jsx
import FAQ from "./components/FAQ/FAQ";
import faqData from "./data/faqData";

function App() {
  return (
    <main>
      <FAQ
        items={faqData}
        defaultOpenId={1}
        allowMultiple={false}
      />
    </main>
  );
}

export default App;
```

## Component Configuration

| Prop | Type | Description |
|---|---|---|
| items | Array | FAQ questions and answers |
| title | String | Custom section heading |
| description | String | Custom section description |
| defaultOpenId | Number / String | Initially expanded question ID |
| allowMultiple | Boolean | Enables multiple expanded answers |
| contactHref | String | Optional contact link destination |

## FAQ Data Format

```javascript
{
  id: 1,
  question: "What IT services do you provide?",
  answer: "Your answer goes here."
}
```

New questions can be added directly to faqData.js without modifying the component logic.

The included FAQ content is illustrative and can be replaced with company-approved content.

## Responsive Design

The component has been tested at the following viewport widths:

| Viewport Width | Result |
|---|---|
| 320px | Passed |
| 375px | Passed |
| 430px | Passed |
| 768px | Passed |
| 1024px | Passed |
| 1440px | Passed |

All tested widths passed horizontal overflow checks.

## Accessibility

The component incorporates:

- Semantic HTML elements
- Native button controls
- Keyboard navigation using Tab and Shift + Tab
- Accordion interaction using Enter and Space
- ARIA expanded state management
- Accessible answer regions
- Visible keyboard focus indicators
- Reduced-motion preference support

## Testing and Quality Assurance

| Test Category | Result |
|---|---|
| Responsive overflow testing | 6/6 Passed |
| Accordion functionality testing | 10/10 Passed |
| Manual accessibility testing | 10/10 Passed |
| ESLint errors | 0 |
| ESLint warnings | 0 |
| Production build | Passed |
| Production preview | Passed |
| Browser console verification | Passed |

Accessibility results are based on manual browser checks and do not constitute formal accessibility certification.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run code quality checks:

```bash
npm run lint
```

## Screenshots

### Desktop View

![Desktop View](screenshots/desktop.png)

### Mobile View

![Mobile View](screenshots/mobile.png)

## Future Enhancements

- FAQ search functionality
- Category-based filtering
- Dark mode support
- API-driven FAQ content
- Content management system integration

