import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, font, mono } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0→1 over [start, end], clamped, eased. */
export const progress = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  });

export const usePop = (start: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - start, fps, config: { damping, mass: 0.6 } });
};

/** Background + fade in/out for every scene. */
export const Scene: React.FC<{ children: React.ReactNode; fadeOut?: boolean }> = ({
  children,
  fadeOut = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = Math.min(
    interpolate(frame, [0, 12], [0, 1], clamp),
    fadeOut ? interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], clamp) : 1,
  );
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #eef1ff 0%, #f4eeff 100%)",
        fontFamily: font,
        color: colors.text,
      }}
    >
      <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Step number + title + subtitle at the top of a scene. */
export const Caption: React.FC<{ step?: number; title: string; subtitle?: string }> = ({
  step,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const t = progress(frame, 4, 22);
  return (
    <div
      style={{
        position: "absolute",
        top: 64,
        width: "100%",
        textAlign: "center",
        opacity: t,
        transform: `translateY(${(1 - t) * 20}px)`,
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: 20 }}>
        {step !== undefined && (
          <span
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              background: colors.brand,
              color: "white",
              fontSize: 34,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {step}
          </span>
        )}
        <span style={{ fontSize: 60, fontWeight: 700, letterSpacing: -1 }}>{title}</span>
      </div>
      {subtitle && (
        <div style={{ fontSize: 32, color: colors.muted, marginTop: 12 }}>{subtitle}</div>
      )}
    </div>
  );
};

export const AppIcon: React.FC<{ size: number }> = ({ size }) => (
  <Img
    src={staticFile("app-icon.png")}
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.22,
      boxShadow: "0 30px 80px rgba(91, 91, 246, 0.35)",
    }}
  />
);

/** The macOS pointer arrow. (x, y) is the tip. */
export const Pointer: React.FC<{ x: number; y: number; pressed?: boolean }> = ({ x, y, pressed }) => (
  <svg
    width={34}
    height={48}
    viewBox="0 0 17 24"
    style={{
      position: "absolute",
      left: x - 2,
      top: y - 1,
      transform: `scale(${pressed ? 0.88 : 1})`,
      transformOrigin: "2px 1px",
      filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.35))",
      zIndex: 50,
    }}
  >
    <path d="M1 1 L1 19 L5.5 14.8 L8.6 22 L11.6 20.7 L8.6 13.7 L14.6 13.7 Z" fill="black" stroke="white" strokeWidth={1.4} strokeLinejoin="round" />
  </svg>
);

/** Small cursor-arrow glyph used for GlideTouch Host's menu bar icon. */
export const MenuBarGlyph: React.FC<{ color?: string }> = ({ color = "#1d1d1f" }) => (
  <svg width={18} height={24} viewBox="0 0 17 24">
    <path d="M1 1 L1 19 L5.5 14.8 L8.6 22 L11.6 20.7 L8.6 13.7 L14.6 13.7 Z" fill={color} />
  </svg>
);

export const MENU_BAR_H = 36;

/** A Mac display: wallpaper, menu bar, and whatever goes on the desktop. */
export const MacScreen: React.FC<{
  width: number;
  height: number;
  left: number;
  top: number;
  showIcon?: number; // 0..1 pop-in of the GlideTouch Host menu bar icon
  iconActive?: boolean;
  children?: React.ReactNode;
}> = ({ width, height, left, top, showIcon = 1, iconActive, children }) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width,
      height,
      borderRadius: 22,
      border: "12px solid #1d1d1f",
      boxShadow: "0 40px 90px rgba(40, 30, 120, 0.25)",
      overflow: "hidden",
      background: "linear-gradient(160deg, #7f9cff 0%, #a98bff 55%, #f0a8d8 100%)",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        height: MENU_BAR_H,
        background: "rgba(255,255,255,0.72)",
        display: "flex",
        alignItems: "center",
        padding: "0 18px",
        fontSize: 17,
        gap: 22,
        color: "#1d1d1f",
      }}
    >
      <span style={{ fontWeight: 700 }}>Finder</span>
      <span>File</span>
      <span>Edit</span>
      <span>View</span>
      <span style={{ flex: 1 }} />
      <span
        style={{
          position: "absolute",
          left: menuIconX(width) - 17,
          top: 4,
          width: 34,
          height: 28,
          borderRadius: 6,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: iconActive ? "rgba(0,0,0,0.12)" : "transparent",
          transform: `scale(${showIcon})`,
          opacity: showIcon,
        }}
      >
        <MenuBarGlyph />
      </span>
      <span>Wi‑Fi</span>
      <span>Sat 9:41</span>
    </div>
    {children}
  </div>
);

/** x of the GlideTouch Host icon's centre, measured from the screen's inner left edge. */
export const menuIconX = (screenWidth: number) => screenWidth - 193;

/** The GlideTouch Host menu, styled after the real MenuView. */
export const HostMenu: React.FC<{
  screenWidth: number;
  open: number; // 0..1
  status: string;
  children: React.ReactNode;
}> = ({ screenWidth, open, status, children }) => (
  <div
    style={{
      position: "absolute",
      top: MENU_BAR_H + 6,
      left: menuIconX(screenWidth) - 330,
      width: 360,
      padding: 18,
      borderRadius: 14,
      background: "rgba(246,246,248,0.97)",
      boxShadow: "0 18px 50px rgba(0,0,0,0.25)",
      fontSize: 17,
      opacity: open,
      transform: `translateY(${(1 - open) * -8}px)`,
      display: "flex",
      flexDirection: "column",
      gap: 12,
    }}
  >
    <div>
      <div style={{ fontWeight: 700, fontSize: 18 }}>GlideTouch Host</div>
      <div style={{ color: colors.muted, fontSize: 15, marginTop: 2 }}>{status}</div>
    </div>
    <div style={{ height: 1, background: "rgba(0,0,0,0.1)" }} />
    {children}
  </div>
);

export const MacButton: React.FC<{ label: string; pressed?: boolean; primary?: boolean }> = ({
  label,
  pressed,
  primary,
}) => (
  <span
    style={{
      display: "inline-block",
      padding: "6px 14px",
      borderRadius: 8,
      fontSize: 16,
      background: primary ? (pressed ? colors.brandDark : colors.brand) : pressed ? "#d4d4da" : "white",
      color: primary ? "white" : colors.text,
      boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
    }}
  >
    {label}
  </span>
);

/** An iPhone frame. Children render inside the screen (width-28 × height-28). */
export const Phone: React.FC<{
  left: number;
  top: number;
  width?: number;
  height?: number;
  children?: React.ReactNode;
}> = ({ left, top, width = 380, height = 780, children }) => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      width,
      height,
      borderRadius: 64,
      background: "#1d1d1f",
      padding: 14,
      boxShadow: "0 40px 90px rgba(40, 30, 120, 0.3)",
    }}
  >
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        borderRadius: 50,
        overflow: "hidden",
        background: "white",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 14,
          left: "50%",
          width: 120,
          height: 34,
          marginLeft: -60,
          borderRadius: 17,
          background: "#000",
          zIndex: 10,
        }}
      />
      {children}
    </div>
  </div>
);

/** A fingertip on the phone. */
export const Finger: React.FC<{ x: number; y: number; opacity: number; pressed?: boolean }> = ({
  x,
  y,
  opacity,
  pressed,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - 30,
      top: y - 30,
      width: 60,
      height: 60,
      borderRadius: 30,
      background: "rgba(91, 91, 246, 0.35)",
      border: "3px solid rgba(91, 91, 246, 0.8)",
      opacity,
      transform: `scale(${pressed ? 0.85 : 1})`,
      zIndex: 20,
    }}
  />
);

/** Expanding ring for taps and clicks. t: 0..1 */
export const Ripple: React.FC<{ x: number; y: number; t: number; size?: number }> = ({
  x,
  y,
  t,
  size = 90,
}) =>
  t <= 0 || t >= 1 ? null : (
    <div
      style={{
        position: "absolute",
        left: x - (size * t) / 2,
        top: y - (size * t) / 2,
        width: size * t,
        height: size * t,
        borderRadius: "50%",
        border: `4px solid ${colors.brand}`,
        opacity: 1 - t,
        zIndex: 40,
      }}
    />
  );

export const CodeText: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 44 }) => (
  <span style={{ fontFamily: mono, fontWeight: 600, fontSize: size, letterSpacing: 2 }}>{children}</span>
);
