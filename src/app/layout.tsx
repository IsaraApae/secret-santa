import type { Metadata, Viewport } from "next";
import { Charm, Instrument_Serif, Noto_Serif_Thai, Salsa, Satisfy } from "next/font/google";
import localFont from "next/font/local";
import { preload } from "react-dom";
import { ConfirmHost } from "@/components/ConfirmHost";
import { Fall } from "@/components/Festive";
import { TopBar } from "@/components/TopBar";
import { OPEN_GRAPH, siteUrl } from "@/lib/site";
import "./globals.css";

// The Cultural Fest CI's faces in its own roles, as the closest free fonts side by side with the CI's
// samples: Satisfy for Vintage Goods (headers), soft Fraunces for Roca One (body text), Instrument Serif
// for Times New Roman MT Condensed (small headers, labels and buttons). Salsa is the CI's own calendar face.
const hand = Satisfy({ weight: "400", subsets: ["latin"], variable: "--font-hand" });
const display = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--font-display" });
// Fraunces at the one softness the page uses, in weights 400 to 700: half the size of Google's file, which
// carries every softness (see src/fonts). Accented and Vietnamese letters load only for names that use them.
// No fallback of their own, as it would sit ahead of the next file: "Body Fallback" in globals.css ends the list.
const body = localFont({
  src: "../fonts/fraunces-latin.woff2",
  weight: "400 700",
  variable: "--font-body",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD" }],
});
const bodyExt = localFont({
  src: "../fonts/fraunces-latin-ext.woff2",
  weight: "400 700",
  variable: "--font-body-ext",
  adjustFontFallback: false,
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});
const bodyViet = localFont({
  src: "../fonts/fraunces-vietnamese.woff2",
  weight: "400 700",
  variable: "--font-body-viet",
  adjustFontFallback: false,
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB" }],
});
// Noto Serif Thai's baht sign alone. A budget is on most pages, and this saves loading all of Thai for it.
const baht = localFont({
  src: "../fonts/baht.woff2",
  weight: "100 900",
  variable: "--font-baht",
  adjustFontFallback: false,
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+0E3F" }],
});
// Only calendars use it, and they draw after the page has loaded.
const calendar = Salsa({ weight: "400", subsets: ["latin"], variable: "--font-cal", preload: false });
// Thai partners in the same spirit: Charm's calligraphy beside Satisfy, and Noto Serif Thai's looped
// letters beside the serifs. Only Thai names and wishes load them.
const thaiHand = Charm({ weight: "400", subsets: ["thai"], variable: "--font-thai-hand", preload: false });
const thai = Noto_Serif_Thai({ subsets: ["thai"], variable: "--font-thai", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  // The home page's title, in search results and link previews. Other pages put their own name first.
  title: { default: "Secret Santa: draw names online with one link", template: "%s · Secret Santa" },
  description: "Draw names for your gift exchange. Share one link and everyone joins.",
  openGraph: OPEN_GRAPH,
  applicationName: "Secret Santa",
  appleWebApp: { capable: true, title: "Secret Santa", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#451f19",
};

const ROOM_ENTRANCE = `try{var p=location.pathname,h=document.documentElement;if(/^\\/[go]\\/[\\w-]{12}$/.test(p)){if(!localStorage.getItem("ss:seen:"+p))h.classList.add("first-room");if(!localStorage.getItem("ss:results:"+p))h.classList.add("new-results")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The lights fill the screen, so they're the largest paint. Start the download
  // with the HTML instead of waiting for the stylesheet to name it.
  preload("/lights.webp", { as: "image", fetchPriority: "high" });
  return (
    <html lang="en" suppressHydrationWarning className={`${hand.variable} ${display.variable} ${body.variable} ${bodyExt.variable} ${bodyViet.variable} ${baht.variable} ${calendar.variable} ${thaiHand.variable} ${thai.variable}`}>
      <body className="min-h-dvh font-sans">
        {/* Starts a room's first-visit entrance, and the guess results' first flip, before the first
            paint (see useRoomEntrance and useResultsReveal), so the page doesn't show and then vanish into them. */}
        <script dangerouslySetInnerHTML={{ __html: ROOM_ENTRANCE }} />
        <div className="edge-strip" aria-hidden />
        <div className="night" aria-hidden />
        {/* Snow falls on every page. */}
        <Fall kind="snow" />
        <TopBar />
        <main className="mx-auto w-full max-w-[640px] space-y-6 px-4 pt-2 pb-[max(48px,env(safe-area-inset-bottom))]">{children}</main>
        <ConfirmHost />
      </body>
    </html>
  );
}
