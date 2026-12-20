"use client";

import InteractiveImageSelector, {
  type ImageData,
} from "@/registry/aistack/smooth/image-select-grid";
import { photoSrc } from "@/registry/aistack/smooth/scene-art";
import { useEffect, useState } from "react";

const demoImages: ImageData[] = ["harbor", "ridge", "lagoon", "orchard", "mesa"].map(
  (seed, index) => ({ id: index + 1, src: photoSrc(seed) })
);

const InteractiveImageSelectorDemo = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const [images, setImages] = useState<ImageData[]>(demoImages);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <>
      {notification ? (
        <div className="fixed top-4 right-4 z-50 rounded-lg border bg-background px-4 py-2 text-sm shadow-lg">
          {notification}
        </div>
      ) : null}
      <InteractiveImageSelector
        images={images}
        onChange={setSelected}
        onDelete={(deleted) =>
          setImages((imgs) => imgs.filter((img) => !deleted.includes(img.id)))
        }
        onShare={(sharedImages) =>
          setNotification(`Shared ${sharedImages.length} images`)
        }
        selectable={false}
        selectedImages={selected}
      />
    </>
  );
};

export default InteractiveImageSelectorDemo;
