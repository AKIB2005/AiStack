A stepped product tour that animates screenshots in and out for each feature.

### When to use

- Feature Carousel is a React component for shadcn/ui built with Motion and next/image
- Use it on landing pages or product tours to explain a multi-step workflow

### Usage

```tsx
export default function Example() {
  return (
    <FeatureCarousel
      title="Your Feature Title"
      description="Your feature description"
      image={{
        step1light1: Image1,
        step1light2: Image2,
        step2light1: Image3,
        step2light2: Image4,
        step3light: Image5,
        step4light: Image6,
        alt: "Feature showcase",
      }}
    />
  );
}
```

### Features

- Smooth transitions between steps with spring animations
- Interactive hover effects with gradient overlay
- Responsive design with mobile-first approach
- Customizable image positions and styles
- Auto-play with manual control
- Progress indicators with step tracking

### Accessibility

The carousel includes:

- ARIA labels for navigation
- Keyboard navigation support
- Focus management
- Screen reader announcements for step changes
- Proper contrast ratios for text
