"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Image from "next/image";
import type { CarouselApi } from "@/components/ui/carousel";

type SliderProps = {
  images: string[];
};

export default function ProductImageSlider({ images }: SliderProps) {
  const [current, setCurrent] = React.useState(0);
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) return;

    // Update current on carousel change
    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on("select", onSelect);

    // Cleanup on unmount
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="relative w-full">
      <Carousel
        className="w-full"
        opts={{ loop: true }}
        setApi={setApi}
      >
        <CarouselContent>
          {images.map((src, idx) => (
            <CarouselItem key={idx} className="flex justify-center">
              <div className="relative w-full h-48 bg-gray-50 rounded-lg overflow-hidden">
                <Image
                  src={src}
                  alt={`Product image ${idx + 1}`}
                  fill
                  className="object-contain p-6"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

      </Carousel>

      <div className="absolute bottom-3 left-2 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => api?.scrollTo(idx)}
            className={`w-2 h-2 rounded-full transition-all ${current === idx ? "bg-black scale-110" : "bg-gray-300"
              }`}
          />
        ))}
      </div>
    </div>
  );
}
