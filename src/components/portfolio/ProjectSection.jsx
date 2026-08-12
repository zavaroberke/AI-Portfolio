import React from 'react';
import Carousel from './Carousel';

export default function ProjectSection({
  number,
  title,
  tag,
  contextTitle,
  contextDescription,
  solutionTitle,
  solutionDescription,
  slides
}) {
  return (
    <section className="max-w-4xl mx-auto mb-32">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-8 gap-2">
        <h2 className="text-2xl font-bold">
          <span className="text-indigo-600">{number}.</span> {title}
        </h2>
        <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-full tracking-wide">{tag}</span>
      </div>

      <Carousel
        carouselId={`carousel-${number}`}
        slides={slides}
        contextTitle={contextTitle}
        contextDescription={contextDescription}
        solutionTitle={solutionTitle}
        solutionDescription={solutionDescription}
      />
    </section>
  );
}
