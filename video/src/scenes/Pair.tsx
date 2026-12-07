import { useCurrentFrame } from "remotion";
import {
  Caption,
  CodeText,
  HostMenu,
  MacButton,
  MacScreen,
  Phone,
  Pointer,
  Ripple,
  Scene,
  menuIconX,
  progress,
  usePop,
} from "../components";
import { colors } from "../theme";

const W = 1000;
const H = 620;
const CODE = "482913";
const FIRST_DIGIT = 84;
const DIGIT_EVERY = 11;
const PAIRED_AT = FIRST_DIGIT + DIGIT_EVERY * CODE.length + 8;

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"];

/** Step 3: Pair New Device… on the Mac, type the code on the phone. */
export const Pair: React.FC = () => {
  const frame = useCurrentFrame();
  const open = progress(frame, 4, 14);
  const buttonPt: [number, number] = [menuIconX(W) - 330 + 92, 152];
  const t = progress(frame, 14, 40);
  // Click Pair New Device…, then move the pointer out of the way so the code is readable.
  const away = progress(frame, 58, 80);
  const pointer: [number, number] = [
    620 + (buttonPt[0] - 620) * t + (300 - buttonPt[0]) * away,
    360 + (buttonPt[1] - 360) * t + (470 - buttonPt[1]) * away,
  ];
  const clicked = frame >= 46;
  const showCode = progress(frame, 52, 62);

  const typed = Math.max(0, Math.min(CODE.length, Math.floor((frame - FIRST_DIGIT) / DIGIT_EVERY) + 1));
  const typingKey = frame >= FIRST_DIGIT && typed <= CODE.length && (frame - FIRST_DIGIT) % DIGIT_EVERY < 5
    ? CODE[typed - 1]
    : null;
  const paired = frame >= PAIRED_AT;
  const check = usePop(PAIRED_AT, 11);

  return (
    <Scene>
      <Caption step={3} title="Pair once with a code" subtitle="Next time, just tap your Mac." />

      <MacScreen width={W} height={H} left={150} top={300} iconActive>
        <HostMenu
          screenWidth={W}
          open={open}
          status={paired ? "Connected: iPhone" : "Waiting for a device on MacBook Pro"}
        >
          {showCode < 1 && (
            <div style={{ opacity: 1 - showCode }}>
              <MacButton label="Pair New Device…" primary pressed={frame >= 46 && frame < 54} />
            </div>
          )}
          {clicked && (
            <div style={{ opacity: showCode }}>
              <div style={{ fontSize: 16 }}>Enter this code on your iPhone</div>
              <CodeText>482 913</CodeText>
              <div style={{ fontSize: 14, color: colors.muted }}>Expires in 5 minutes</div>
            </div>
          )}
        </HostMenu>
        <Ripple x={buttonPt[0]} y={buttonPt[1]} t={progress(frame, 46, 64)} size={70} />
        <Pointer x={pointer[0]} y={pointer[1]} pressed={frame >= 46 && frame < 54} />
      </MacScreen>

      <Phone left={1340} top={250}>
        <div style={{ padding: "84px 28px 0", textAlign: "center" }}>
          <div style={{ fontSize: 18, color: colors.muted }}>Pair with</div>
          <div style={{ fontSize: 30, fontWeight: 700, marginTop: 2 }}>MacBook Pro</div>
          <div style={{ fontSize: 16, color: colors.muted, margin: "14px 0 26px" }}>
            Enter the code shown on your Mac.
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
            {CODE.split("").map((digit, i) => (
              <div
                key={i}
                style={{
                  width: 42,
                  height: 54,
                  borderRadius: 10,
                  border: `2px solid ${paired ? colors.green : i === typed && !paired ? colors.brand : "#d8d8de"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  fontWeight: 600,
                  marginRight: i === 2 ? 10 : 0,
                }}
              >
                {i < typed ? digit : ""}
              </div>
            ))}
          </div>
          <div
            style={{
              height: 90,
              marginTop: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontSize: 24,
              fontWeight: 700,
              color: "#1f9d48",
              opacity: check,
              transform: `scale(${0.6 + 0.4 * check})`,
            }}
          >
            <span
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                background: colors.green,
                color: "white",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✓
            </span>
            Paired
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "14px 10px 34px",
            background: "#d3d5dc",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 8,
          }}
        >
          {KEYS.map((key, i) => (
            <div
              key={i}
              style={{
                height: 52,
                borderRadius: 8,
                background: key === "" ? "transparent" : key === typingKey ? "#aeb2bd" : "white",
                boxShadow: key === "" ? undefined : "0 1px 0 rgba(0,0,0,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
              }}
            >
              {key}
            </div>
          ))}
        </div>
      </Phone>
    </Scene>
  );
};
