import { useCurrentFrame } from "remotion";
import {
  AppIcon,
  Caption,
  HostMenu,
  MacButton,
  MacScreen,
  Pointer,
  Ripple,
  Scene,
  menuIconX,
  progress,
  usePop,
} from "../components";
import { colors } from "../theme";

type Pt = [number, number];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const W = 1100;
const H = 680;
const LEFT = (1920 - W) / 2 - 12;
const TOP = 280;

/** Step 1: GlideTouch Host appears in the menu bar; click it and press Grant Access. */
export const InstallHost: React.FC = () => {
  const frame = useCurrentFrame();
  const icon = usePop(18, 10);
  const iconPt: Pt = [menuIconX(W), 20];
  const grantPt: Pt = [menuIconX(W) - 330 + 70, 236];

  let pointer = lerp([520, 380], iconPt, progress(frame, 30, 68));
  pointer = lerp(pointer, grantPt, progress(frame, 98, 124));
  const clickMenu = frame >= 72 && frame < 78;
  const clickGrant = frame >= 128 && frame < 136;
  const open = progress(frame, 76, 88);

  return (
    <Scene>
      <Caption step={1} title="Install GlideTouch Host on your Mac" subtitle="It lives in your menu bar." />
      <MacScreen width={W} height={H} left={LEFT} top={TOP} showIcon={icon} iconActive={frame >= 72}>
        <HostMenu screenWidth={W} open={open} status="Waiting for a device on MacBook Pro">
          <div style={{ color: "#e08600", fontWeight: 600 }}>⚠ Accessibility access needed</div>
          <div style={{ fontSize: 15, color: colors.muted, lineHeight: 1.35 }}>
            macOS only lets GlideTouch Host move the pointer after you allow it in Privacy &amp; Security → Accessibility.
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <MacButton label="Grant Access" primary pressed={clickGrant} />
            <MacButton label="Open Settings" />
          </div>
        </HostMenu>
        <Ripple x={iconPt[0]} y={iconPt[1]} t={progress(frame, 72, 90)} size={70} />
        <Ripple x={grantPt[0]} y={grantPt[1]} t={progress(frame, 128, 146)} size={70} />
        <Pointer x={pointer[0]} y={pointer[1]} pressed={clickMenu || clickGrant} />
      </MacScreen>
    </Scene>
  );
};

const Toggle: React.FC<{ on: number }> = ({ on }) => (
  <div
    style={{
      width: 52,
      height: 30,
      borderRadius: 15,
      background: on > 0.5 ? colors.brand : "#d8d8de",
      position: "relative",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 3,
        left: 3 + on * 22,
        width: 24,
        height: 24,
        borderRadius: 12,
        background: "white",
        boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
      }}
    />
  </div>
);

/** Step 2: System Settings → Privacy & Security → Accessibility → turn on GlideTouch Host. */
export const AllowAccessibility: React.FC = () => {
  const frame = useCurrentFrame();
  const win = { left: 140, top: 80, width: 820, height: 540 };
  const togglePt: Pt = [win.left + win.width - 73, win.top + 128];
  const pointer = lerp([480, 520], togglePt, progress(frame, 22, 70));
  const on = progress(frame, 80, 92);
  const done = progress(frame, 100, 112);

  const sidebar = ["Wi‑Fi", "Bluetooth", "General", "Privacy & Security", "Displays"];
  return (
    <Scene>
      <Caption step={2} title="Allow Accessibility" subtitle="So GlideTouch Host can move your pointer." />
      <MacScreen width={W} height={H} left={LEFT} top={TOP}>
        <div
          style={{
            position: "absolute",
            ...win,
            borderRadius: 14,
            background: "white",
            boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
            overflow: "hidden",
            display: "flex",
          }}
        >
          <div style={{ width: 240, background: "#f0f0f4", padding: "54px 14px", fontSize: 17 }}>
            {sidebar.map((item) => (
              <div
                key={item}
                style={{
                  padding: "9px 12px",
                  borderRadius: 8,
                  marginBottom: 4,
                  background: item === "Privacy & Security" ? colors.brand : "transparent",
                  color: item === "Privacy & Security" ? "white" : colors.text,
                }}
              >
                {item}
              </div>
            ))}
          </div>
          <div style={{ flex: 1, padding: "26px 28px" }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>‹ Accessibility</div>
            <div style={{ fontSize: 16, color: colors.muted, margin: "10px 0 22px" }}>
              Allow the apps below to control your computer.
            </div>
            <div style={{ border: "1px solid #e4e4ea", borderRadius: 12 }}>
              {[
                { name: "GlideTouch Host", on, icon: true },
                { name: "Script Editor", on: 0, icon: false },
              ].map((row, i) => (
                <div
                  key={row.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 18px",
                    height: 44,
                    borderTop: i ? "1px solid #e4e4ea" : undefined,
                    fontSize: 19,
                  }}
                >
                  {row.icon ? (
                    <AppIcon size={40} />
                  ) : (
                    <div style={{ width: 40, height: 40, borderRadius: 9, background: "#c9c9d2" }} />
                  )}
                  <span style={{ flex: 1 }}>{row.name}</span>
                  <Toggle on={row.on} />
                </div>
              ))}
            </div>
            <div
              style={{
                marginTop: 26,
                fontSize: 19,
                color: "#1f9d48",
                fontWeight: 600,
                opacity: done,
              }}
            >
              ✓ GlideTouch Host can now move the pointer
            </div>
          </div>
        </div>
        <Ripple x={togglePt[0]} y={togglePt[1]} t={progress(frame, 78, 96)} size={70} />
        <Pointer x={pointer[0]} y={pointer[1]} pressed={frame >= 78 && frame < 86} />
      </MacScreen>
    </Scene>
  );
};
