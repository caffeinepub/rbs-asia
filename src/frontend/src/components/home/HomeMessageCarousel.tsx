import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

const slides = [
  {
    title: 'Comprehensive Risk Analytics',
    description: 'Advanced quantitative methods for measuring, monitoring, and managing investment, market, and credit risk across your portfolio.',
    highlight: 'Data-Driven Insights',
  },
  {
    title: 'Regulatory Excellence',
    description: 'Stay ahead of evolving regulatory requirements with frameworks designed for compliance, governance, and transparent reporting.',
    highlight: 'Compliance Ready',
  },
  {
    title: 'Strategic Partnership',
    description: 'We work alongside your team to build sustainable risk management capabilities that grow with your organization.',
    highlight: 'Long-Term Success',
  },
];

export default function HomeMessageCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleInteraction = () => {
    setIsPaused(true);
  };

  return (
    <div
      className="relative w-full max-w-4xl mx-auto"
      onMouseEnter={handleInteraction}
      onTouchStart={handleInteraction}
    >
      <Card className="overflow-hidden bg-card/50 backdrop-blur border-primary/20">
        <CardContent className="p-8 md:p-12">
          <div className="relative min-h-[280px] flex flex-col justify-center">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`${
                  index === currentSlide ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
                } ${
                  prefersReducedMotion ? '' : 'transition-opacity duration-500'
                } flex flex-col justify-center p-4`}
              >
                <div className="inline-block mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {slide.highlight}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  {slide.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? 'w-8 bg-primary'
                      : 'w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="h-10 w-10"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                aria-label="Next slide"
                className="h-10 w-10"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
