// The glyphs use the same 16-pixel grid on the small folders and detail pages.
const glyphs: Record<string, string> = {
  awards: "M4 2H12V7H11V9H9V10H7V9H5V7H4Z M4 3H1V6H2V7H4 M12 3H15V6H14V7H12 M8 10V14 M5 14H11",
  hackathons:
    "M4 4H3V5H2V6H1V9H2V10H3V11H4 M12 4H13V5H14V6H15V9H14V10H13V11H12 M10 2V4H9V7H8V10H7V13H6V14",
  personal: "M6 1H10V2H11V6H10V7H6V6H5V2H6Z M2 14V11H4V10H6V9H10V10H12V11H14V14Z",
  school:
    "M1 5H3V4H5V3H7V2H9V3H11V4H13V5H15V6H13V7H11V8H9V9H7V8H5V7H3V6H1Z M4 8V12H6V13H10V12H12V8 M15 6V11",
  feel: "M1 4H3V2H7V4H9V2H13V4H15V8H13V10H11V12H9V14H7V12H5V10H3V8H1Z",
  "ecohome-studio": "M1 8H3V6H5V4H7V2H9V4H11V6H13V8H15 M3 8V14H6V10H10V14H13V8",
  beacon: "M5 1H11V2H13V4H14V8H13V10H11V12H10V14H9V15H7V14H6V12H5V10H3V8H2V4H3V2H5Z M6 5H10V8H6Z",
  argus:
    "M10 1H5V2H3V4H2V6H1V10H2V12H4V14H6V15H10V14H12V12H14V10H15V7 M9 4H6V5H5V6H4V10H6V12H10V11H11V10H12V8 M8 8H9V7H10V6H11V5H12V4H13V3H14V2H15",
  senicare: "M6 1H10V6H15V10H10V15H6V10H1V6H6Z",
  "smart-air":
    "M8 1V7H6V9H5 M8 7H10V9H11 M6 4H4V5H3V7H2V9H1V14H5V13H7V9 M10 4H12V5H13V7H14V9H15V14H11V13H9V9",
  music4you: "M5 13V4H8V3H11V2H14V11 M5 7H8V6H11V5H14 M2 12H5V14H2Z M11 10H14V12H11Z",
  "ez-form": "M2 1H10V3H12V5H14V15H2Z M10 1V6H14 M5 6H7 M5 9H11 M5 12H11",
};

const ball = [
  "     ######     ",
  "   ###    ###   ",
  "  ####    ####  ",
  " #####    ##### ",
  " ##  ##  ##  ## ",
  "##    ####    ##",
  "#    ######    #",
  "#    ######    #",
  "#    ######    #",
  "##   ######   ##",
  "######    ######",
  " ####      #### ",
  " ####      #### ",
  "  ###      ###  ",
  "   ##########   ",
  "     ######     ",
]
  .map((row, y) =>
    Array.from(row.matchAll(/#+/g), (m) => `M${m.index} ${y}h${m[0].length}v1H${m.index}Z`).join(
      "",
    ),
  )
  .join("");

export function FolderArt({ slug }: { slug: string }) {
  return (
    <svg
      className="folder-art"
      aria-hidden="true"
      viewBox="0 0 40 34"
      shapeRendering="crispEdges"
      fill="currentColor"
    >
      <path d="M2 8V2H4V0H16V2H18V4H34V6H36V11H2Z" />
      <path fill="#fafafa" d="M5 6H33V13H5Z" />
      <path fill="#111" d="M0 7H15V9H17V10H38V15H0Z" />
      <path d="M0 9H14V11H16V12H38V14H40V32H38V34H2V32H0Z" />
      <g transform="translate(12 15)" color="#09121b">
        {slug === "check-in-champions" ? (
          <path d={ball} />
        ) : (
          <path
            d={glyphs[slug]}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="square"
          />
        )}
      </g>
    </svg>
  );
}

export function Trophy() {
  return (
    <svg
      className="trophy"
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M3 1H13V2H16V7H14V8H12V9H11V10H9V13H12V15H4V13H7V10H5V9H4V8H2V7H0V2H3Z M2 4V6H3V4Z M13 4V6H14V4Z"
      />
      <path fill="#fff1a2" d="M5 2H7V6H5Z" />
    </svg>
  );
}
