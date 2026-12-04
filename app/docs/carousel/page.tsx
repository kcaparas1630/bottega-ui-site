import { CodeBlock } from "../../code-block";
import {
  Code,
  DocSection,
  FamilyPage,
  KeyboardTable,
  Prose,
  PropsTable,
  TryIt,
} from "../_family/doc-parts";
import { familyMetadata } from "@/shared/site-map";
import { Specimens } from "../_family/doc-parts";
import { CarouselStates } from "./carousel-specimens";

export const metadata = familyMetadata("carousel");

const usage = `"use client";

import { Carousel, CarouselSlide } from "bottega-ui";
import Image from "next/image";

const photos = [
  { src: "/apron-front.jpg", label: "Front", alt: "The apron from the front" },
  { src: "/apron-pocket.jpg", label: "Pocket", alt: "Its left pocket, close up" },
];

export function ApronPhotos() {
  return (
    <Carousel label="Linen apron photos">
      {photos.map((photo) => (
        <CarouselSlide key={photo.src} label={photo.label}>
          <Image src={photo.src} alt={photo.alt} width={800} height={600} />
        </CarouselSlide>
      ))}
    </Carousel>
  );
}`;

export default function CarouselPage() {
  return (
    <FamilyPage
      slug="carousel"
      intro={
        <>
          <p>
            A carousel shows a row of slides, such as photos of one product, one
            slide wide at a time. Slides scroll sideways and snap into place,
            and a person moves through them with Previous and Next.
          </p>
          <p>
            Its position is a sequence, so it carries the line: a stop for each
            slide, yellow up to the current one. Slides change only when a
            person asks; nothing advances on a timer.
          </p>
        </>
      }
    >
      <DocSection id="states" heading="Every state">
        <TryIt>
          Press Previous and Next, point at them and Tab to them below. On a
          touch screen, swipe the slides.
        </TryIt>
        <Specimens>
          <CarouselStates />
        </Specimens>
      </DocSection>

      <DocSection id="usage" heading="Use it">
        <Prose>
          <p>
            The carousel is a region named by its <Code>label</Code>, and each
            slide a group named by its place and label, such as &ldquo;2 of 4:
            Pocket&rdquo;. It stops at its first and last slides rather than
            looping. Under reduced motion it jumps between slides instead of
            scrolling smoothly.
          </p>
          <p>
            With one slide it shows no line or buttons; with none it shows
            nothing. Every word it says can be given in your language.
          </p>
        </Prose>
        <CodeBlock code={usage} label="Using Carousel and CarouselSlide" />
      </DocSection>

      <DocSection id="props" heading="Props">
        <PropsTable
          component="Carousel"
          props={[
            {
              name: "label",
              type: "string",
              description: "Required. Names the carousel.",
            },
            {
              name: "children",
              type: "ReactNode",
              description: "Required. The CarouselSlide slides.",
            },
            {
              name: "previousName",
              type: "string",
              description:
                "Names the Previous button. “Previous slide” when left out.",
            },
            {
              name: "nextName",
              type: "string",
              description: "Names the Next button. “Next slide” when left out.",
            },
            {
              name: "slidesName",
              type: "string",
              description:
                "Names the scrolling row of slides. “Slides” when left out.",
            },
            {
              name: "positionName",
              type: "(position: number, total: number) => string",
              description: "Words for the position, such as “Slide 2 of 4”.",
            },
            {
              name: "slideName",
              type: "(position: number, total: number, label: string) => string",
              description: "Names each slide, such as “2 of 4: Pocket”.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the carousel as a whole.",
            },
            {
              name: "classNames",
              type: "{ root, slides, slide, controls, previous, next, position, line, travelledLine, stop, positionText }",
              description: (
                <>
                  Classes for each part, each a string, except <Code>stop</Code>
                  : a function given the stop&apos;s state and whether it is
                  arriving, which returns its classes.
                </>
              ),
            },
          ]}
        />
        <PropsTable
          component="CarouselSlide"
          props={[
            {
              name: "label",
              type: "string",
              description: "Required. Names the slide, after its place.",
            },
            {
              name: "children",
              type: "ReactNode",
              description: "Required. What the slide shows.",
            },
            {
              name: "className",
              type: "string",
              description: "Classes for the slide.",
            },
          ]}
        />
      </DocSection>

      <DocSection id="keyboard" heading="Keyboard">
        <KeyboardTable
          rows={[
            {
              keys: ["Tab"],
              does: "Moves to the row of slides, then through anything focusable on the slides, then to Previous and Next. Reaching a link on a slide out of view brings that slide into view and updates the position.",
            },
            {
              keys: ["Enter", "Space"],
              does: "On Previous or Next, moves one slide. A disabled button at either end is skipped.",
            },
          ]}
        />
      </DocSection>
    </FamilyPage>
  );
}
