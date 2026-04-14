# HNG Profile Card

A responsive, accessible React Profile Card component built with modern frontend patterns.

## Features

- **Semantic HTML**: Uses proper semantic tags (article, header, figure, section)
- **Accessibility**: WCAG AA compliant with proper ARIA labels and keyboard navigation
- **Responsive Design**: Adapts to mobile (320px), tablet (768px), and desktop (1024px+)
- **Live Time Display**: Shows current epoch time in milliseconds, updates every second
- **Social Links**: Opens in new tabs with proper security attributes
- **High Contrast & Reduced Motion Support**: Respects user preferences

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd HNG_PROFILE_CARD
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Run tests:
```bash
npm test
```

## Component Props

The ProfileCard component accepts the following props:

- `name` (string): User's full name
- `bio` (string): Short biography
- `avatarUrl` (string): URL to user's avatar image
- `socialLinks` (array): Array of social link objects with `network`, `url`, and `label`
- `hobbies` (array): Array of hobby strings
- `dislikes` (array): Array of dislike strings
- `updateTimeInterval` (number): Time update interval in milliseconds (default: 1000)

## Usage Example

```jsx
import ProfileCard from './ProfileCard';

function App() {
  return (
    <ProfileCard
      name="Jane Doe"
      bio="Full-stack developer passionate about building great products."
      avatarUrl="https://example.com/avatar.jpg"
      socialLinks={[
        { network: "twitter", url: "https://twitter.com/janedoe", label: "Twitter" },
        { network: "github", url: "https://github.com/janedoe", label: "GitHub" }
      ]}
      hobbies={["Coding", "Reading", "Hiking"]}
      dislikes={["Bugs", "Slow internet"]}
    />
  );
}
```

## Testing

The component includes comprehensive tests covering:

- Rendering with correct data-testid attributes
- Time updates
- Accessibility features
- Semantic HTML structure
- Custom props
- Default props

Run tests with:
```bash
npm test
```

## Project Structure

```
HNG_PROFILE_CARD/
├── index.html
├── package.json
├── vite.config.js
├── vitest.setup.js
├── README.md
└── src/
    ├── main.jsx
    ├── index.css
    ├── ProfileCard.jsx
    ├── ProfileCard.css
    └── ProfileCard.test.jsx
```

## Built With

- React 18
- Vite
- Vitest
- Testing Library

## License

MIT