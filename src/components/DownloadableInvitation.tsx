import { toPng } from "html-to-image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Eye, Loader2, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { QRCodeSVG } from "qrcode.react";
import backgroundImage from "../backgrownd.png";

type DownloadableInvitationProps = {
  guestName: string;
  guestsCount: number;
};

type CardArtworkProps = {
  guestName: string;
  guestsCount: number;
  invitationCode: string;
  qrValue: string;
};

function buildCode(guestName: string, guestsCount: number) {
  const seed = `${guestName}-${guestsCount}`.split("").reduce((total, char) => {
    return total + char.charCodeAt(0);
  }, 2026);

  return `INV-2026-${String(seed % 10000).padStart(4, "0")}`;
}

function buildFileName(guestName: string) {
  const cleanedName =
    guestName
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "guest";

  return `wedding-invitation-${cleanedName}.png`;
}

function waitForImages(node: HTMLElement) {
  const images = Array.from(node.querySelectorAll("img"));

  return Promise.all(
    images.map(
      (image) =>
        new Promise<void>((resolve) => {
          if (image.complete) {
            resolve();
            return;
          }

          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        }),
    ),
  );
}

function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M32 43C78 43 91 19 124 19C154 19 164 43 196 43C226 43 238 23 260 23C282 23 294 43 324 43C356 43 366 19 396 19C429 19 442 43 488 43"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M260 10C269 27 285 38 306 43C285 48 269 59 260 76C251 59 235 48 214 43C235 38 251 27 260 10Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeOpacity="0.82"
        strokeWidth="2"
      />
      <path
        d="M260 22C265 32 274 39 286 43C274 47 265 54 260 64C255 54 246 47 234 43C246 39 255 32 260 22Z"
        stroke="currentColor"
        strokeOpacity="0.92"
        strokeWidth="2"
      />
      <path
        d="M188 43C207 43 219 30 232 17M188 43C207 43 219 56 232 69M332 43C313 43 301 30 288 17M332 43C313 43 301 56 288 69"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M120 43C134 27 148 27 162 43C148 59 134 59 120 43ZM400 43C386 27 372 27 358 43C372 59 386 59 400 43Z"
        stroke="currentColor"
        strokeOpacity="0.36"
        strokeWidth="2"
      />
      <circle cx="260" cy="43" r="4" fill="currentColor" fillOpacity="0.72" />
      <circle cx="186" cy="43" r="3" fill="currentColor" fillOpacity="0.34" />
      <circle cx="334" cy="43" r="3" fill="currentColor" fillOpacity="0.34" />
    </svg>
  );
}

function DetailBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[18px] border border-champagne/35 bg-ivory/72 px-8 py-6 shadow-[0_18px_44px_rgba(116,79,38,0.11)]">
      <p className="text-[25px] font-bold leading-none text-oldgold">
        {label}
      </p>
      <div className="mt-4 text-[34px] font-bold leading-[1.42] text-espresso">
        {children}
      </div>
    </div>
  );
}

function CardArtwork({
  guestName,
  guestsCount,
  invitationCode,
  qrValue,
}: CardArtworkProps) {
  return (
    <div
      dir="rtl"
      className="invitation-card-font relative h-[1920px] w-[1080px] overflow-hidden bg-ivory text-center text-espresso"
    >
      <img
        src={backgroundImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
        draggable="false"
      />
      <img
        src={backgroundImage}
        alt=""
        className="absolute inset-y-0 left-0 h-full w-[48%] object-cover object-left opacity-[0.82]"
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, #000 0%, #000 58%, transparent 100%)",
          maskImage:
            "linear-gradient(90deg, #000 0%, #000 58%, transparent 100%)",
        }}
        draggable="false"
      />
      <img
        src={backgroundImage}
        alt=""
        className="absolute inset-y-0 right-0 h-full w-[48%] object-cover object-right opacity-[0.8]"
        style={{
          WebkitMaskImage:
            "linear-gradient(270deg, #000 0%, #000 58%, transparent 100%)",
          maskImage:
            "linear-gradient(270deg, #000 0%, #000 58%, transparent 100%)",
        }}
        draggable="false"
      />
      <img
        src={backgroundImage}
        alt=""
        className="absolute left-0 top-0 h-[36%] w-[46%] object-cover object-left-top opacity-[0.9]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse at 0% 0%, #000 0%, #000 42%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse at 0% 0%, #000 0%, #000 42%, transparent 78%)",
        }}
        draggable="false"
      />
      <img
        src={backgroundImage}
        alt=""
        className="absolute right-0 top-0 h-[36%] w-[46%] object-cover object-right-top opacity-[0.86]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse at 100% 0%, #000 0%, #000 42%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse at 100% 0%, #000 0%, #000 42%, transparent 78%)",
        }}
        draggable="false"
      />
      <img
        src={backgroundImage}
        alt=""
        className="absolute bottom-0 left-0 h-[38%] w-[48%] object-cover object-left-bottom opacity-[0.92]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse at 0% 100%, #000 0%, #000 44%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse at 0% 100%, #000 0%, #000 44%, transparent 78%)",
        }}
        draggable="false"
      />
      <img
        src={backgroundImage}
        alt=""
        className="absolute bottom-0 right-0 h-[38%] w-[48%] object-cover object-right-bottom opacity-[0.92]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse at 100% 100%, #000 0%, #000 44%, transparent 78%)",
          maskImage:
            "radial-gradient(ellipse at 100% 100%, #000 0%, #000 44%, transparent 78%)",
        }}
        draggable="false"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_16%,rgba(255,255,255,0.84),transparent_450px),linear-gradient(90deg,rgba(255,248,237,0.24)_0%,rgba(255,248,237,0.78)_22%,rgba(255,248,237,0.96)_50%,rgba(255,248,237,0.78)_78%,rgba(255,248,237,0.24)_100%),linear-gradient(180deg,rgba(255,248,237,0.46)_0%,rgba(255,248,237,0.36)_45%,rgba(244,224,195,0.5)_100%)]" />
      <div className="absolute inset-y-0 left-[22%] right-[22%] bg-[linear-gradient(90deg,transparent,rgba(255,252,246,0.74)_14%,rgba(255,252,246,0.88)_50%,rgba(255,252,246,0.74)_86%,transparent)]" />
      <div className="absolute inset-10 rounded-[26px] border border-oldgold/42" />
      <div className="absolute inset-20 rounded-[18px] border border-champagne/32" />
      <div className="absolute left-20 top-20 h-40 w-40 rounded-full border border-champagne/25 opacity-40" />
      <div className="absolute bottom-20 right-20 h-48 w-48 rounded-full border border-champagne/20 opacity-45" />

      <div className="relative z-10 flex h-full flex-col items-center px-24 py-24">
        <Ornament className="h-[86px] w-[520px] text-oldgold" />

        <p className="mt-12 text-[46px] font-bold leading-tight text-oldgold">
          بطاقة دعوة خاصة
        </p>

        <h3
          dir="ltr"
          className="mt-7 font-names text-[92px] font-semibold leading-none text-oud"
        >
          Ahmed & Fatimah
        </h3>

        <div className="mt-9 h-px w-[420px] bg-gradient-to-r from-transparent via-champagne to-transparent" />

        <p className="mt-11 max-w-[820px] text-[35px] font-medium leading-[1.78] text-oud">
          ببالغ السرور والاعتزاز
          <br />
          نتشرف بدعوتكم لحضور حفل زفافنا
          <br />
          آملين أن تتزين هذه المناسبة السعيدة
          <br />
          بحضوركم الكريم
          <br />
          ومشاركتكم لنا أفراحنا
        </p>

        <div className="mt-14 grid w-full grid-cols-2 gap-5 text-right">
          <DetailBlock label="اسم المدعو:">{guestName}</DetailBlock>
          <DetailBlock label="عدد المرافقين:">{guestsCount}</DetailBlock>
        </div>

        <div className="mt-5 grid w-full grid-cols-2 gap-5 text-right">
          <DetailBlock label="التاريخ:">
            <span dir="ltr">15 November 2026</span>
          </DetailBlock>
          <DetailBlock label="الوقت:">9:00 مساءً</DetailBlock>
        </div>

        <div className="mt-5 w-full rounded-[18px] border border-champagne/35 bg-ivory/72 px-8 py-6 text-right shadow-[0_18px_44px_rgba(116,79,38,0.11)]">
          <p className="text-[25px] font-bold leading-none text-oldgold">
            الموقع:
          </p>
          <p className="mt-4 text-[34px] font-bold leading-[1.55] text-espresso">
            قاعة الاحتفال
            <br />
            الرياض، المملكة العربية السعودية
          </p>
        </div>

        <p className="mt-12 text-[31px] font-bold leading-[1.55] text-oud">
          يرجى إظهار هذه البطاقة عند الدخول
        </p>

        <div className="mt-6 rounded-[14px] border border-oldgold/38 bg-white/58 px-9 py-5">
          <p className="text-[24px] font-bold text-oldgold">رمز الدعوة:</p>
          <p dir="ltr" className="mt-2 text-[34px] font-bold tracking-[0.12em] text-espresso">
            {invitationCode}
          </p>
        </div>

        <div className="mt-8 rounded-[18px] border border-champagne/45 bg-white p-5 shadow-[0_18px_42px_rgba(84,53,25,0.12)]">
          <QRCodeSVG
            value={qrValue}
            size={250}
            bgColor="#ffffff"
            fgColor="#000000"
            level="M"
            includeMargin
          />
        </div>

        <p className="mt-5 text-[29px] font-bold text-oldgold">رمز الدخول</p>

        <div className="mt-auto">
          <Ornament className="h-[74px] w-[460px] text-oldgold opacity-80" />
        </div>
      </div>
    </div>
  );
}

export default function DownloadableInvitation({
  guestName,
  guestsCount,
}: DownloadableInvitationProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [previewScale, setPreviewScale] = useState(0.3);
  const invitationCode = useMemo(
    () => buildCode(guestName, guestsCount),
    [guestName, guestsCount],
  );

  const qrValue = `Wedding Invitation
Ahmed & Fatimah
Guest: ${guestName}
Guests: ${guestsCount}
Date: 15 November 2026
Time: 9:00 PM
Venue: Riyadh
Code: ${invitationCode}`;

  useEffect(() => {
    if (!isPreviewOpen) {
      return;
    }

    const updateScale = () => {
      const widthScale = (window.innerWidth - 40) / 1080;
      const heightScale = (window.innerHeight - 330) / 1920;
      setPreviewScale(Math.max(0.18, Math.min(widthScale, heightScale, 0.34)));
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    return () => window.removeEventListener("resize", updateScale);
  }, [isPreviewOpen]);

  const handleDownload = async () => {
    const exportRoot = previewCardRef.current ?? cardRef.current;

    if (!exportRoot) {
      return;
    }

    const cardElement =
      exportRoot.querySelector<HTMLElement>(".invitation-card-font") ??
      exportRoot;

    setIsDownloading(true);

    try {
      if ("fonts" in document) {
        await document.fonts.ready;
      }

      await waitForImages(cardElement);

      const dataUrl = await toPng(cardElement, {
        cacheBust: true,
        pixelRatio: 1,
        width: 1080,
        height: 1920,
        backgroundColor: "#fff8ed",
      });

      const link = document.createElement("a");
      link.download = buildFileName(guestName);
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } finally {
      setIsDownloading(false);
    }
  };

  const previewModal =
    typeof document === "undefined"
      ? null
      : createPortal(
          <AnimatePresence>
            {isPreviewOpen && (
              <motion.div
                className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/48 px-4 py-6 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="معاينة صورة الدعوة"
                  className="relative max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-auto rounded-[8px] border border-champagne/35 bg-ivory/96 p-4 text-center shadow-[0_28px_80px_rgba(42,35,28,0.28)] sm:p-6"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => setIsPreviewOpen(false)}
                    className="absolute left-4 top-4 grid size-10 place-items-center rounded-full border border-champagne/45 bg-ivory text-oud transition hover:bg-pearl focus:outline-none focus-visible:ring-2 focus-visible:ring-oldgold"
                    aria-label="إغلاق المعاينة"
                  >
                    <X size={18} strokeWidth={1.8} />
                  </button>

                  <h3 className="pt-7 text-2xl font-bold text-oud sm:text-3xl">
                    معاينة صورة الدعوة
                  </h3>

                  <div
                    className="relative mx-auto mt-5 overflow-hidden rounded-[8px] border border-champagne/35 bg-ivory shadow-gold"
                    style={{
                      width: 1080 * previewScale,
                      height: 1920 * previewScale,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: 1080,
                        height: 1920,
                        transform: `scale(${previewScale})`,
                        transformOrigin: "top left",
                      }}
                    >
                      <div ref={previewCardRef} className="h-[1920px] w-[1080px]">
                        <CardArtwork
                          guestName={guestName}
                          guestsCount={guestsCount}
                          invitationCode={invitationCode}
                          qrValue={qrValue}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-[6px] border border-oldgold/50 bg-oldgold px-5 py-3 font-bold text-ivory shadow-[0_14px_28px_rgba(116,79,38,0.18)] transition hover:bg-oud disabled:cursor-wait disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-oldgold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                  >
                    {isDownloading ? (
                      <Loader2
                        className="animate-spin"
                        size={18}
                        strokeWidth={1.8}
                      />
                    ) : (
                      <Download size={18} strokeWidth={1.8} />
                    )}
                    {isDownloading ? "جاري تجهيز الصورة" : "تنزيل الصورة"}
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        );

  const exportCard =
    typeof document === "undefined"
      ? null
      : createPortal(
          <div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 -z-10 h-[1920px] w-[1080px] overflow-hidden"
          >
            <div ref={cardRef} className="h-[1920px] w-[1080px]">
              <CardArtwork
                guestName={guestName}
                guestsCount={guestsCount}
                invitationCode={invitationCode}
                qrValue={qrValue}
              />
            </div>
          </div>,
          document.body,
        );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsPreviewOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-oldgold/50 bg-oldgold px-5 py-3 font-bold text-ivory shadow-[0_14px_28px_rgba(116,79,38,0.18)] transition hover:bg-oud focus:outline-none focus-visible:ring-2 focus-visible:ring-oldgold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
      >
        <Eye size={18} strokeWidth={1.8} />
        تحميل صورة الدعوة
      </button>

      {previewModal}
      {exportCard}
    </>
  );
}
