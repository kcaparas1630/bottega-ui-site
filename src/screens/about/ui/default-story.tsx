import {
  ByHandExample,
  SameSitesExample,
  TimeExample,
} from "./default-examples";
import { DefaultLine, DefaultPanel } from "./panel";

export function DefaultStory() {
  return (
    <div id="story" tabIndex={-1} className="outline-none">
      <DefaultPanel>
        <DefaultLine>
          I love building websites. One used to take me weeks. Then I built one
          with AI, and it took less than an hour. It felt like magic.
        </DefaultLine>
        <TimeExample />
      </DefaultPanel>

      <DefaultPanel>
        <DefaultLine>
          It kept feeling like magic until I noticed that my site looked like
          everyone else&apos;s: the small pill above the headline, the two
          buttons side by side, the three cards with an icon in a rounded
          square.
        </DefaultLine>
        <SameSitesExample />
      </DefaultPanel>

      <DefaultPanel>
        <DefaultLine>
          AI designs from what it has already seen. This is that page. I have
          built it before, and maybe so have you.
        </DefaultLine>
      </DefaultPanel>

      <DefaultPanel>
        <DefaultLine>
          That hour didn&apos;t include the hard parts: a keyboard, a phone,
          speed, a first-time visitor. At work I did those by hand, on one
          project and then again on the next.
        </DefaultLine>
        <ByHandExample />
      </DefaultPanel>
    </div>
  );
}
