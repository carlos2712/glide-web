import { useCurrentFrame } from "remotion";
import {
  Caption,
  Finger,
  MacScreen,
  Phone,
  Pointer,
  Ripple,
  Scene,
  progress,
  usePop,
} from "../components";
import { colors } from "../theme";

export const BEAT = 105;
type Pt = [number, number];

const beats = [
  "Drag one finger to move the pointer",
  "Tap to click",
  "Drag two fingers to scroll",
  "Tap with two fingers to right-click",
];

const SCALE = 1.3;
const F0: Pt = [100, 600];
const F1: Pt = [250, 300];
const BUTTON: Pt = [730, 128];
const P0: Pt = [BUTTON[0] - (F1[0] - F0[0]) * SCALE, BUTTON[1] - (F1[1] - F0[1]) * SCALE];
const IN_WINDOW: Pt = [480, 350];

const fingerPathA = (t: number): Pt => [
  F0[0] + (F1[0] - F0[0]) * t + Math.sin(Math.PI * t) * 70,
  F0[1] + (F1[1] - F0[1]) * t,
];

/** Fades a finger in at `start` and out at `end`. */
const fingerOpacity = (f: number, start: number, end: number) =>
  Math.min(progress(f, start, start + 6), 1 - progress(f, end, end + 8));

const BeatLabel: React.FC<{ frame: number }> = ({ frame }) => {
  const i = Math.min(beats.length - 1, Math.floor(frame / BEAT));
  const local = frame - i * BEAT;
  const t = Math.min(progress(local, 0, 10), i === beats.length - 1 ? 1 : 1 - progress(local, BEAT - 8, BEAT));
  return (
    <div style={{ position: "absolute", top: 168, width: "100%", textAlign: "center" }}>
      <span
        style={{
          display: "inline-block",
          padding: "12px 30px",
          borderRadius: 40,
          background: "white",
          boxShadow: "0 8px 24px rgba(40,30,120,0.12)",
          fontSize: 34,
          fontWeight: 600,
          color: colors.brandDark,
          opacity: t,
          transform: `translateY(${(1 - t) * 10}px)`,
        }}
      >
        {beats[i]}
      </span>
    </div>
  );
};

/** Step 4: the four basic gestures, phone and Mac side by side. */
export const Gestures: React.FC = () => {
  const f = useCurrentFrame();
  const a = 0;
  const b = BEAT;
  const c = BEAT * 2;
  const d = BEAT * 3;

  // Beat A: one finger moves, the pointer follows.
  const tA = progress(f, a + 12, a + 88);
  const fingerA = fingerPathA(tA);
  let pointer: Pt = [P0[0] + (fingerA[0] - F0[0]) * SCALE, P0[1] + (fingerA[1] - F0[1]) * SCALE];
  // Beat C starts by moving the pointer into the window so there's something to scroll.
  const toWindow = progress(f, c + 2, c + 20);
  pointer = [pointer[0] + (IN_WINDOW[0] - pointer[0]) * toWindow, pointer[1] + (IN_WINDOW[1] - pointer[1]) * toWindow];

  // Beat B: tap → click the New Note button.
  const tapAt = b + 30;
  const newNote = progress(f, tapAt + 4, tapAt + 14);

  // Beat C: two fingers drag up → scroll.
  const scrollT = progress(f, c + 30, c + 92);
  const scroll = scrollT * 240;

  // Beat D: two-finger tap → context menu.
  const rightAt = d + 30;
  const menu = usePop(rightAt + 3, 13);

  const pressed = (at: number) => f >= at && f < at + 7;

  return (
    <Scene>
      <Caption step={4} title="Use your iPhone as a trackpad" />
      <BeatLabel frame={f} />

      <Phone left={250} top={262}>
        <div
          style={{
            position: "absolute",
            top: 64,
            left: 22,
            right: 22,
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 16,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 5, background: colors.green }} />
          Connected to MacBook Pro
          <span style={{ flex: 1 }} />
          <span style={{ color: colors.muted }}>12 ms</span>
        </div>
        <div
          style={{
            position: "absolute",
            top: 104,
            left: 14,
            right: 14,
            bottom: 30,
            borderRadius: 26,
            background: colors.panel,
          }}
        />
        {/* Beat A */}
        <Finger x={fingerA[0]} y={fingerA[1]} opacity={fingerOpacity(f, a + 4, a + 92)} />
        {/* Beat B */}
        <Finger x={180} y={420} opacity={fingerOpacity(f, tapAt - 14, tapAt + 16)} pressed={pressed(tapAt)} />
        <Ripple x={180} y={420} t={progress(f, tapAt, tapAt + 18)} />
        {/* Beat C */}
        {[146, 216].map((x) => (
          <Finger key={x} x={x} y={590 - scroll} opacity={fingerOpacity(f, c + 20, c + 96)} />
        ))}
        {/* Beat D */}
        {[146, 216].map((x) => (
          <Finger key={x} x={x} y={420} opacity={fingerOpacity(f, rightAt - 14, rightAt + 18)} pressed={pressed(rightAt)} />
        ))}
        <Ripple x={181} y={420} t={progress(f, rightAt, rightAt + 18)} size={150} />
      </Phone>

      <MacScreen width={1000} height={620} left={740} top={300}>
        <div
          style={{
            position: "absolute",
            left: 180,
            top: 90,
            width: 620,
            height: 450,
            borderRadius: 14,
            background: "white",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 76,
              borderBottom: "1px solid #ececf0",
              display: "flex",
              alignItems: "center",
              padding: "0 18px",
              gap: 8,
              position: "relative",
              zIndex: 2,
              background: "white",
            }}
          >
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <span key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
            ))}
            <span style={{ marginLeft: 16, fontSize: 20, fontWeight: 700 }}>Notes</span>
            <span style={{ flex: 1 }} />
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                fontSize: 17,
                background: pressed(tapAt + 2) ? colors.brandDark : colors.brand,
                color: "white",
              }}
            >
              New Note
            </span>
          </div>
          <div style={{ padding: "8px 18px", transform: `translateY(${-scroll * SCALE}px)` }}>
            <div
              style={{
                height: newNote * 58,
                opacity: newNote,
                overflow: "hidden",
                borderRadius: 10,
                background: "rgba(91,91,246,0.12)",
                display: "flex",
                alignItems: "center",
                padding: "0 14px",
                fontSize: 19,
                fontWeight: 600,
                marginBottom: newNote * 6,
              }}
            >
              New Note
            </div>
            {Array.from({ length: 16 }, (_, i) => (
              <div key={i} style={{ padding: "12px 14px", borderBottom: "1px solid #f0f0f4" }}>
                <div style={{ height: 14, width: 160 + ((i * 53) % 200), borderRadius: 7, background: "#d6d6de" }} />
                <div style={{ height: 10, width: 300 + ((i * 37) % 200), borderRadius: 5, background: "#ececf0", marginTop: 8 }} />
              </div>
            ))}
          </div>
        </div>

        <Ripple x={BUTTON[0]} y={BUTTON[1]} t={progress(f, tapAt + 2, tapAt + 20)} size={70} />

        {/* Context menu */}
        <div
          style={{
            position: "absolute",
            left: IN_WINDOW[0] + 10,
            top: IN_WINDOW[1] + 6,
            width: 220,
            padding: 6,
            borderRadius: 10,
            background: "rgba(246,246,248,0.98)",
            boxShadow: "0 14px 40px rgba(0,0,0,0.28)",
            fontSize: 17,
            opacity: menu,
            transform: `scale(${0.9 + 0.1 * menu})`,
            transformOrigin: "top left",
            zIndex: 30,
          }}
        >
          {["Copy", "Paste", "Share…", "Get Info"].map((item, i) => (
            <div
              key={item}
              style={{
                padding: "8px 12px",
                borderRadius: 6,
                background: i === 0 ? colors.brand : "transparent",
                color: i === 0 ? "white" : colors.text,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        <Pointer x={pointer[0]} y={pointer[1]} pressed={pressed(tapAt + 2) || pressed(rightAt + 2)} />
      </MacScreen>
    </Scene>
  );
};
