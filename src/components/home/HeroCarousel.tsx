"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { perfumes } from "@/data/perfumes";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HeroCarousel() {
  return (
    <section className="relative w-full h-[80vh] min-h-[600px] overflow-hidden">
      <Carousel className="w-full h-full" opts={{ loop: true }}>
        <CarouselContent>
          {perfumes.slice(0, 3).map((perfume, index) => (
            <CarouselItem key={perfume.id} className="relative w-full h-[80vh] min-h-[600px]">
              <div className="absolute inset-0 z-0">
                <Image
                  src={perfume.imageUrl}
                  alt={perfume.name}
                  fill
                  sizes="100vw"
                  className="object-cover brightness-[0.7]"
                  priority={index === 0}
                />
              </div>
              <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-start text-white max-w-2xl">
                <span className="text-sm font-medium tracking-[0.3em] uppercase mb-4 text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
                  Featured Fragrance
                </span>
                <h2 className="text-5xl md:text-7xl font-headline mb-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
                  {perfume.name}
                </h2>
                <p className="text-lg mb-8 leading-relaxed opacity-90 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                  {perfume.description}
                </p>
                <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-700">
                  <Link href={`/perfumes/${perfume.id}`}>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-none px-10">
                      Discover Scent
                    </Button>
                  </Link>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="absolute bottom-12 right-24 z-20 hidden md:flex gap-4">
          <CarouselPrevious className="static translate-y-0 rounded-none bg-white/10 border-white/20 text-white hover:bg-white hover:text-black" />
          <CarouselNext className="static translate-y-0 rounded-none bg-white/10 border-white/20 text-white hover:bg-white hover:text-black" />
        </div>
      </Carousel>
    </section>
  );
}
