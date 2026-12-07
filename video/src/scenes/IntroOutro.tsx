import { useCurrentFrame } from "remotion";
import { AppIcon, Scene, progress, usePop } from "../components";
import { colors } from "../theme";

const Centered: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
    }}
  >
    {children}
  </div>
);

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const icon = usePop(4);
  const title = progress(frame, 16, 34);
  const sub = progress(frame, 26, 44);
  return (
    <Scene>
      <Centered>
        <div style={{ transform: `scale(${icon})` }}>
          <AppIcon size={240} />
        </div>
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            letterSpacing: -2,
            marginTop: 56,
            opacity: title,
            transform: `translateY(${(1 - title) * 24}px)`,
          }}
        >
          How to use GlideTouch
        </div>
        <div style={{ fontSize: 40, color: colors.muted, marginTop: 16, opacity: sub }}>
          Turn your iPhone into your Mac&apos;s trackpad.
        </div>
      </Centered>
    </Scene>
  );
};

const Pill: React.FC<{ title: string; sub: string; primary?: boolean; t: number }> = ({
  title,
  sub,
  primary,
  t,
}) => (
  <div
    style={{
      padding: "22px 40px",
      borderRadius: 22,
      background: primary ? colors.brand : "white",
      color: primary ? "white" : colors.text,
      boxShadow: "0 12px 30px rgba(40,30,120,0.18)",
      textAlign: "left",
      opacity: t,
      transform: `translateY(${(1 - t) * 20}px)`,
    }}
  >
    <div style={{ fontSize: 22, opacity: 0.75 }}>{sub}</div>
    <div style={{ fontSize: 34, fontWeight: 700 }}>{title}</div>
  </div>
);

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const icon = usePop(2);
  const title = progress(frame, 10, 26);
  const pills = progress(frame, 24, 42);
  return (
    <Scene fadeOut={false}>
      <Centered>
        <div style={{ transform: `scale(${icon})` }}>
          <AppIcon size={200} />
        </div>
        <div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -2, marginTop: 44, opacity: title }}>
          GlideTouch
        </div>
        <div style={{ fontSize: 38, color: colors.muted, marginTop: 8, opacity: title }}>
          That&apos;s it. Your iPhone is now your Mac&apos;s trackpad.
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 56 }}>
          <Pill primary sub="Download on the App Store" title="GlideTouch for iPhone & iPad" t={pills} />
          <Pill sub="Free download" title="GlideTouch Host for Mac" t={pills} />
        </div>
      </Centered>
    </Scene>
  );
};
