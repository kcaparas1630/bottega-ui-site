"use client";

import { Carousel, CarouselSlide } from "bottega-ui";
import type { ReactNode } from "react";
import { Specimen, Specimens } from "@/shared/specimen";

const photos = [
  { name: "Front", caption: "Linen apron in ink, from the front." },
  { name: "Pocket", caption: "Two deep pockets, stitched by hand." },
  { name: "Back", caption: "Crossed straps at the back." },
  { name: "Buckle", caption: "A brass buckle at the waist." },
];

function Photo({
  name,
  caption,
  children,
}: {
  name: string;
  caption: string;
  children?: ReactNode;
}) {
  return (
    <div className="grid h-48 content-end gap-1 rounded-panel bg-panel-white p-6">
      <p className="text-2xl font-extrabold">{name}</p>
      <p className="text-base font-medium text-timetable-grey">{caption}</p>
      {children}
    </div>
  );
}

export function CarouselStates() {
  return (
    <Specimens>
      <Specimen
        width="wide"
        name="Four slides"
        note="It starts on its first slide, with Previous disabled. Press Next: the line travels and the next stop arrives, the position below says where you are, and Next is disabled on the last slide. It never moves on its own."
      >
        <div className="max-w-96">
          <Carousel label="Linen apron photos">
            {photos.map((photo) => (
              <CarouselSlide key={photo.name} label={photo.name}>
                <Photo name={photo.name} caption={photo.caption}>
                  {photo.name === "Pocket" && (
                    <a
                      href="#keyboard"
                      className="w-fit text-base font-bold underline decoration-2 underline-offset-4"
                    >
                      How the keyboard reaches this slide
                    </a>
                  )}
                </Photo>
              </CarouselSlide>
            ))}
          </Carousel>
        </div>
      </Specimen>
      <Specimen
        width="wide"
        name="Two slides to a view"
        note="Slides narrower than the carousel, set through classNames. It still reaches every slide and can go back from the end."
      >
        <div className="max-w-[30rem]">
          <Carousel
            label="Linen apron details"
            classNames={{ slide: "basis-[calc(50%-0.5rem)]" }}
          >
            {photos.map((photo) => (
              <CarouselSlide key={photo.name} label={photo.name}>
                <div className="grid h-32 content-end rounded-panel bg-panel-white p-5">
                  <p className="text-xl font-extrabold">{photo.name}</p>
                </div>
              </CarouselSlide>
            ))}
          </Carousel>
        </div>
      </Specimen>
      <Specimen
        width="wide"
        name="One slide"
        note="With a single slide there is nowhere to go, so it shows no line and no buttons."
      >
        <div className="max-w-96">
          <Carousel label="Brass pen photos">
            <CarouselSlide label="Front">
              <Photo name="Front" caption="Brass pen nib set, in its tin." />
            </CarouselSlide>
          </Carousel>
        </div>
      </Specimen>
    </Specimens>
  );
}
