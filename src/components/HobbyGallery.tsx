import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import travel from "../assets/hobbies/travel.txt?raw";
import gym from "../assets/hobbies/gym.txt?raw";
import bouldering from "../assets/hobbies/bouldering.txt?raw";
import reading from "../assets/hobbies/reading.txt?raw";
import music from "../assets/hobbies/music.txt?raw";

type Hobby = {
  label: string;
  art: string;
  caption: ReactNode;
};

const groupedPages: Hobby[][] = [
  [
    {
      label: "Gym",
      art: gym,
      caption: (
        <p>
          I’ve been going to the gym for about five years. It’s become an essential part of my
          routine, especially since I spend most of my workday sitting at a desk.
        </p>
      ),
    },
    {
      label: "Bouldering",
      art: bouldering,
      caption: (
        <p>
          I only started bouldering recently, but it’s been such a fun challenge and a great way to
          catch up with friends. I’m climbing in the V4–V5 range now, and I can’t wait to get
          better.
        </p>
      ),
    },
  ],
  [
    {
      label: "Travel",
      art: travel,
      caption: (
        <p>
          I love travelling. Some of my favourite memories are of exploring new places, experiencing
          different cultures and spending time in nature. My favourite trips were to the UK, France,
          Mexico and Indonesia.
        </p>
      ),
    },
  ],
  [
    {
      label: "Reading",
      art: reading,
      caption: (
        <>
          <p>My top three books</p>
          <ol>
            <li>The Count of Monte Cristo</li>
            <li>Meditations</li>
            <li>The Brothers Karamazov</li>
          </ol>
        </>
      ),
    },
    {
      label: "Music",
      art: music,
      caption: (
        <p>
          I’ve met so many of my friends through music. It’ll always be a big part of my life. Some
          of my favourite artists are Kanye, 2hollis, Calvin Harris, Tiffany Day, Lucy Bedroque and
          Travis Scott.
        </p>
      ),
    },
  ],
];
const hobbies = groupedPages.flat();
const singlePages = hobbies.map((hobby) => [hobby]);

function HobbyArt({ hobby, narrow }: { hobby: Hobby; narrow: boolean }) {
  const captions = narrow ? hobbies : [hobby];
  const lines = hobby.art.trimEnd().split("\n");
  const columns = Math.max(...lines.map((line) => line.length));
  // Each monospace cell is 10 units wide. Scale the complete drawing as one piece.
  return (
    <figure>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${columns * 10} ${lines.length * 18}`}
        fill="currentColor"
      >
        {lines.map((line, i) => (
          <text key={i} x="0" y={14 + i * 18}>
            {line}
          </text>
        ))}
      </svg>
      <figcaption>
        {captions.map((item) => (
          <div key={item.label} aria-hidden={item !== hobby}>
            <strong>{item.label}</strong>
            {item.caption}
          </div>
        ))}
      </figcaption>
    </figure>
  );
}

export function HobbyGallery() {
  const gallery = useRef<HTMLElement>(null);
  const [narrow, setNarrow] = useState(false);
  // Track the hobby so resizing keeps it visible in either layout.
  const [selected, setSelected] = useState(groupedPages[0][0]);
  const pages = narrow ? singlePages : groupedPages;
  const page = pages.findIndex((group) => group.includes(selected));
  const current = pages[page];

  useLayoutEffect(() => {
    const element = gallery.current!;
    const updateLayout = () => setNarrow(element.getBoundingClientRect().width <= 560);
    updateLayout();
    const observer = new ResizeObserver(updateLayout);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function turn(direction: number) {
    // On short screens, start the next page at its first drawing.
    const panel = gallery.current?.closest(".scroll-area");
    if (
      panel &&
      gallery.current &&
      gallery.current.getBoundingClientRect().top < panel.getBoundingClientRect().top
    ) {
      gallery.current.scrollIntoView({ block: "start" });
    }
    const next = (page + direction + pages.length) % pages.length;
    setSelected(pages[next][0]);
  }

  return (
    <section ref={gallery} className="hobby-gallery" aria-label="Hobbies gallery">
      <div className="hobby-art">
        {current.map((hobby) => (
          <HobbyArt key={hobby.label} hobby={hobby} narrow={narrow} />
        ))}
      </div>
      <div className="hobby-controls" data-row="">
        <button type="button" aria-label="Previous gallery page" onClick={() => turn(-1)}>
          <ArrowLeft aria-hidden="true" />
        </button>
        <span role="status" aria-atomic="true">
          <span aria-hidden="true">
            {page + 1} / {pages.length}
          </span>
          <span className="sr-only">
            Page {page + 1} of {pages.length}. {current.map((hobby) => hobby.label).join(" and ")}
          </span>
        </span>
        <button type="button" aria-label="Next gallery page" onClick={() => turn(1)}>
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
