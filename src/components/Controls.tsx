import { ArrowLeft, Check, CircleHelp, Keyboard, Palette } from "lucide-react";
import { useLayoutEffect, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { actions, themes } from "../data/content";

type Run = { run: (path: string, opener: string) => void };

export function Prompt({ run }: Run) {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [unknown, setUnknown] = useState(false);
  const [index, setIndex] = useState(0);
  const term = text.trim().toLowerCase();
  const search = term === "/up" ? "/back" : term;
  const matches = actions.filter(
    ({ path, label }) => path.includes(search) || label.toLowerCase().includes(search),
  );
  const choices = matches.length
    ? matches
    : [{ path: "/help", label: "Unknown command. Open Help" }];
  const selected = open ? "option-" + choices[index].path : undefined;

  useLayoutEffect(() => {
    if (!open) return;
    const menu = document.getElementById("commands")!;
    const bar = menu.closest("footer")!;
    // Short pages may have less room above the input than the usual menu height.
    const fitMenu = () => {
      menu.style.setProperty("--menu-space", `${bar.getBoundingClientRect().top - 12}px`);
    };
    fitMenu();
    const observer = new ResizeObserver(fitMenu);
    observer.observe(bar.closest("main")!);
    return () => observer.disconnect();
  }, [open]);

  useLayoutEffect(() => {
    if (selected) document.getElementById(selected)?.scrollIntoView({ block: "nearest" });
  }, [selected, term]);

  function dismiss() {
    setOpen(false);
    setUnknown(false);
  }

  function submit(path: string) {
    dismiss();
    setText("");
    setIndex(0);
    run(path, "prompt");
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    )
      return;
    if (event.key === "Enter") {
      event.preventDefault();
      if (!open || (!matches.length && !unknown)) {
        setOpen(true);
        if (!matches.length) setUnknown(true);
      } else submit(choices[index].path);
    } else if (open && ["Escape", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      if (event.key === "Escape") dismiss();
      else
        setIndex(
          Math.max(0, Math.min(choices.length - 1, index + (event.key === "ArrowDown" ? 1 : -1))),
        );
    }
  }

  return (
    <footer>
      <div className="command-bar" data-row="">
        <div className="command">
          <span aria-hidden="true">❯</span>
          <label className="sr-only" htmlFor="prompt">
            Jump to a section
          </label>
          <input
            id="prompt"
            type="text"
            role="combobox"
            aria-describedby={unknown ? "hint command-error" : "hint"}
            aria-invalid={unknown || undefined}
            aria-expanded={open}
            aria-controls="commands"
            aria-autocomplete="list"
            aria-activedescendant={selected}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Jump to a section…"
            value={text}
            onBlur={dismiss}
            onClick={() => setOpen(true)}
            onKeyDown={handleKey}
            onChange={(event) => {
              setText(event.target.value);
              setUnknown(false);
              setOpen(true);
              setIndex(0);
            }}
          />
          <div id="commands" role="listbox" aria-label="Commands" hidden={!open}>
            {choices.map(({ path, label }, i) => (
              <div
                role="option"
                id={"option-" + path}
                key={path}
                aria-selected={index === i}
                onMouseDown={(e) => e.preventDefault()}
                onPointerMove={(event) => {
                  if (event.movementX || event.movementY) setIndex(i);
                }}
                onClick={() => submit(path)}
              >
                <span>{path}</span>
                {label}
              </div>
            ))}
          </div>
        </div>
        <button aria-label="Theme" id="theme" onClick={() => run("/theme", "theme")}>
          <Palette />
          <span>Theme</span>
        </button>
        <button aria-label="Help" id="help" onClick={() => run("/help", "help")}>
          <CircleHelp />
          <span>Help</span>
        </button>
      </div>
      <span id="command-error" className="sr-only" role="status">
        {unknown && "Unknown command. Press Enter to open Help or edit your command."}
      </span>
      <p id="hint">
        <Keyboard aria-hidden="true" /> Fully navigable with keyboard
      </p>
    </footer>
  );
}

const shortcuts = [
  ["↑ ↓", "Move between controls or folder rows", "Up and Down arrows"],
  ["← →", "Move across a row", "Left and Right arrows"],
  ["Enter", "Open a link or confirm a choice"],
  ["Space", "Activate a button"],
  ["Esc", "Close suggestions or go back"],
  ["Page Up / Page Down", "Scroll through longer content"],
  ["Tab / Shift + Tab", "Move forward or back through controls"],
];

export function Help({ run }: Run) {
  return (
    <div className="scroll-area help-page">
      <section>
        <h1>Keyboard shortcuts</h1>
        <dl>
          {shortcuts.map(([key, detail, spokenKey]) => (
            <div key={key}>
              <dt>
                <kbd aria-hidden={spokenKey ? true : undefined}>{key}</kbd>
                {spokenKey && <span className="sr-only">{spokenKey}</span>}
              </dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Commands</h2>
        {actions.map(({ path, label }) => (
          <button
            key={path}
            id={"action-" + path.slice(1)}
            onClick={() => run(path, "action-" + path.slice(1))}
          >
            <span>{path}</span>
            {label}
          </button>
        ))}
      </section>
    </div>
  );
}

export function Theme({ back }: { back: () => void }) {
  const [saved] = useState(
    () => document.documentElement.style.getPropertyValue("--saved") || themes[0][1],
  );
  const [preview, setPreview] = useState(saved);
  useLayoutEffect(() => {
    document.documentElement.style.setProperty("--preview", preview);
    return () => {
      document.documentElement.style.removeProperty("--preview");
    };
  }, [preview]);
  function confirm(color: string) {
    document.documentElement.style.setProperty("--saved", color);
    try {
      localStorage.setItem("accent", color);
    } catch {
      /* Session only. */
    }
    back();
  }
  return (
    <div className="theme-page">
      <h1>Theme</h1>
      <p>Choose an accent colour. Press Esc to cancel.</p>
      {themes.map(([name, color]) => (
        <button
          key={color}
          aria-pressed={saved === color}
          onClick={() => confirm(color)}
          onFocus={() => setPreview(color)}
          onBlur={() => setPreview(saved)}
          onPointerMove={(event) => {
            if (event.movementX || event.movementY) setPreview(color);
          }}
          onPointerLeave={() => {
            if (!document.documentElement.hasAttribute("data-keyboard")) setPreview(saved);
          }}
        >
          <span style={{ backgroundColor: color }} />
          {name}
          {saved === color && <Check aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}

export function BackLink({ to = "/", back }: { to?: string; back?: () => void }) {
  return (
    <Link
      id="back"
      to={to}
      onClick={(event) => {
        if (
          back &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.altKey &&
          !event.shiftKey &&
          event.button === 0
        ) {
          event.preventDefault();
          back();
        }
      }}
    >
      <ArrowLeft size="1em" aria-hidden="true" /> <u>Back</u>
    </Link>
  );
}
