"use client";

import { Check, Copy, QrCode, Share } from "lucide-react";
import { useEffect, useState } from "react";
import { askConfirm } from "@/lib/client/confirm";
import { useT } from "@/lib/i18n";
import { ICON, Section } from "./ui";

/** Copying the older way, for in-app browsers that refuse the clipboard. */
function copyOldWay(text: string) {
  const box = document.createElement("textarea");
  box.value = text;
  box.readOnly = true;
  box.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.append(box);
  box.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    box.remove();
  }
}

export function useCopy() {
  const t = useT();
  const [copied, setCopied] = useState(false);
  return {
    copied,
    copy: async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Neither way worked: show it, to copy by hand.
        if (!copyOldWay(text)) return void askConfirm({ title: t("copyByHand"), message: text });
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    },
  };
}

export function ShareCard({ url, groupName }: { url: string; groupName: string }) {
  const t = useT();
  const { copied, copy } = useCopy();
  const [qr, setQr] = useState("");
  const [canShare, setCanShare] = useState(false);
  const text = t("shareText", { name: groupName });

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
  }, []);

  async function toggleQr() {
    if (qr) return setQr("");
    // Loaded on first use: most visits never open the QR code. If it can't load (offline, or a new
    // version of the site went live meanwhile), the button just stays as it is.
    try {
      const { toDataURL } = await import("qrcode");
      setQr(await toDataURL(url, { width: 560, margin: 1 }));
    } catch {}
  }

  return (
    <Section title={t("shareLink")} sticker="megaphone">
      <div className="card space-y-3 p-4">
        <p className="px-1 text-[15px] leading-snug text-ink-2">{t("shareBlurb")}</p>
        {/* The link preview from g/[id]/opengraph-image, so the organiser sees what everyone gets. */}
        <figure className="space-y-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${url}/opengraph-image`} alt={t("previewAlt")} width={1200} height={630} loading="lazy" decoding="async" className="aspect-[1200/630] w-full rounded-lg bg-[var(--night)] shadow-[0_6px_14px_rgb(0_0_0/0.3)]" />
          <figcaption className="px-1 text-[13px] text-ink-2">{t("previewCaption")}</figcaption>
        </figure>
        <p className="tag truncate px-4 py-3 text-[15px]">{url}</p>
        <div className="grid grid-cols-2 gap-2">
          {canShare && (
            <button type="button" className="btn-secondary h-12" onClick={() => navigator.share({ title: groupName, text, url }).catch(() => {})}>
              <Share size={20} {...ICON} aria-hidden /> {t("share")}
            </button>
          )}
          <button type="button" className="btn-primary h-12 whitespace-nowrap !px-4" onClick={() => copy(url)}>
            {copied ? <Check size={20} {...ICON} aria-hidden /> : <Copy size={20} {...ICON} aria-hidden />}
            {copied ? t("copied") : t("copyLink")}
          </button>
          <button type="button" className="btn-green h-12 whitespace-nowrap" aria-expanded={Boolean(qr)} onClick={toggleQr}>
            <QrCode size={20} {...ICON} aria-hidden /> {t("showQr")}
          </button>
        </div>
        {qr && (
          <figure className="space-y-2 pt-1 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={qr} alt={t("qrAlt")} width={280} height={280} className="mx-auto rounded-lg bg-white p-3" />
            <figcaption className="text-[13px] text-ink-2">{t("scanToJoin")}</figcaption>
          </figure>
        )}
      </div>
    </Section>
  );
}
