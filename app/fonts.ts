import localFont from "next/font/local";

export const poppins = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [
    { path: "./fonts/Poppins-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Poppins-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Poppins-Black.ttf", weight: "900", style: "normal" },
  ],
});

export const inter = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "./fonts/Inter_24pt-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Inter_24pt-Italic.ttf", weight: "400", style: "italic" },
    { path: "./fonts/Inter_24pt-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Inter_24pt-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Inter_24pt-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Inter_24pt-Black.ttf", weight: "900", style: "normal" },
  ],
});

export const jetbrainsMono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "./fonts/JetBrainsMono-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/JetBrainsMono-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/JetBrainsMono-Bold.ttf", weight: "700", style: "normal" },
  ],
});
