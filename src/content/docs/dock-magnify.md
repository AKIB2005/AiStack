An app dock whose icons grow as the cursor passes over them, with expandable panels.

### When to use

- Dock is a React navigation component for shadcn/ui built with Motion springs
- Use it for app launchers, portfolio navigation, or toolbars where a row of icon shortcuts should respond to hover

### Usage

```tsx
import {
  Card,
  Dock,
  DockCard,
  DockDivider,
  useDock,
} from "@/components/ui/Dock";
```

```tsx
// Example usage of the Dock component with animated cards and dividers

const DockDemo = () => {
  const gradients = [
    "/gradients/mesh.jpg",
    "/gradients/mesh.jpg",
    "/gradients/mesh.jpg",
    "/gradients/mesh.jpg",
    "/gradients/mesh.jpg",
    "/gradients/mesh.jpg",
    null,
    "/gradients/mesh.jpg",
  ];

  const openIcons = [
    <CircleIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <TriangleIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <SquareIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <PentagonIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <HexagonIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <OctagonIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
    <OctagonIcon className="h-8 w-8 fill-black stroke-black rounded-full" />, // skip
    <BlocksIcon className="h-8 w-8 fill-black stroke-black rounded-full" />,
  ];

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Dock>
        {gradients.map((src, index) =>
          src ? (
            <DockCard key={src} id={`${index}`}>
              <Card src={src} id={`${index}`}>
                {openIcons[index]}
              </Card>
            </DockCard>
          ) : (
            <DockDivider key={index} />
          )
        )}
      </Dock>
    </div>
  );
};

export default DockDemo;
```
