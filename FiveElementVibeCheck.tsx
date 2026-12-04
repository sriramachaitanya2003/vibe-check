import React, { useState } from 'react';
import {
  ELEMENT_RESULTS,
  VIBE_ROUNDS,
  VibeElementId,
  resolveWinningElement,
} from './vibeCheckData';
import { ArrowLeft, Download, RotateCcw } from 'lucide-react';

const MOON_MOTIF_URL =
  '/images/moonlight-voyages-coastal-celestial-motifs/moonlight-voyages-coastal-celestial-motifs/svg/crescent-moon.svg';

export interface FiveElementVibeCheckProps {
  /** Base folder inside public/ once wired into the main site (default: '/vibe-check') */
  assetBasePath?: string;
  onBack?: () => void;
}

type ScreenStep = 'welcome' | 'quiz' | 'reveal';

function wrapCanvasLine(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(' ');
  let line = '';
  let y = startY;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = `${line}${words[i]} `;
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, y);
      line = `${words[i]} `;
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, y);
}

function triggerImageDownload(url: string, filename: string, revokeAfterMs = 0) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
    if (revokeAfterMs > 0 && url.startsWith('blob:')) {
      URL.revokeObjectURL(url);
    }
  }, revokeAfterMs || 250);
}

function downloadWallpaperPostcardPng(
  elementId: VibeElementId,
  customImgEl?: HTMLImageElement | null
) {
  const res = ELEMENT_RESULTS[elementId];
  const { palette } = res;
  const filename = `Moonlight-Voyages-2027-${res.label}.png`;
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    if (customImgEl?.src) {
      triggerImageDownload(customImgEl.src, filename);
    }
    return;
  }

  const hasLoadedPhoto =
    Boolean(customImgEl) && customImgEl!.complete && customImgEl!.naturalWidth > 0;

  if (hasLoadedPhoto && customImgEl) {
    const imgW = customImgEl.naturalWidth;
    const imgH = customImgEl.naturalHeight;
    const scale = Math.max(1080 / imgW, 1920 / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    ctx.drawImage(customImgEl, (1080 - drawW) / 2, (1920 - drawH) / 2, drawW, drawH);

    const scrim = ctx.createLinearGradient(0, 1220, 0, 1920);
    scrim.addColorStop(0, 'rgba(11, 16, 24, 0)');
    scrim.addColorStop(0.45, 'rgba(11, 16, 24, 0.68)');
    scrim.addColorStop(1, 'rgba(11, 16, 24, 0.9)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 1220, 1080, 700);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, 1920);
    grad.addColorStop(0, palette.top);
    grad.addColorStop(0.55, palette.mid);
    grad.addColorStop(1, palette.bottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.arc(540, 1040, 260, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = 'rgba(11, 16, 24, 0.38)';
    ctx.fillRect(0, 1380, 1080, 540);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = palette.accent;
  ctx.font = '600 28px "DM Sans", sans-serif';
  ctx.fillText(res.badge, 540, 1555);

  ctx.fillStyle = '#F2E9D2';
  ctx.font = 'italic 500 50px "Cormorant Garamond", Georgia, serif';
  wrapCanvasLine(ctx, res.cardLine, 540, 1640, 840, 58);

  ctx.fillStyle = 'rgba(242, 233, 210, 0.58)';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('MOONLIGHT VOYAGES', 540, 1805);

  try {
    canvas.toBlob((blob) => {
      if (blob) {
        const blobUrl = URL.createObjectURL(blob);
        triggerImageDownload(blobUrl, filename, 2500);
      } else if (hasLoadedPhoto && customImgEl?.src) {
        triggerImageDownload(customImgEl.src, filename);
      }
    }, 'image/png');
  } catch {
    if (hasLoadedPhoto && customImgEl?.src) {
      triggerImageDownload(customImgEl.src, filename);
    }
  }
}

export const FiveElementVibeCheck: React.FC<FiveElementVibeCheckProps> = ({
  assetBasePath = '/vibe-check',
  onBack,
}) => {
  const wallpaperImgRef = React.useRef<HTMLImageElement | null>(null);
  const [step, setStep] = useState<ScreenStep>('welcome');
  const [roundIndex, setRoundIndex] = useState(0);
  const [selections, setSelections] = useState<VibeElementId[]>([]);
  const [cardCandidateIdx, setCardCandidateIdx] = useState<Record<string, number>>({});
  const [wallpaperStatus, setWallpaperStatus] = useState<'png' | 'jpg' | 'svg'>('png');

  const handleStart = () => {
    setSelections([]);
    setRoundIndex(0);
    setWallpaperStatus('png');
    setStep('quiz');
  };

  const handleSelectCard = (element: VibeElementId) => {
    const nextSelections = [...selections, element];
    setSelections(nextSelections);
    if (roundIndex < VIBE_ROUNDS.length - 1) {
      setRoundIndex((prev) => prev + 1);
    } else {
      setStep('reveal');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStepBack = () => {
    if (roundIndex === 0) {
      setSelections([]);
      setStep('welcome');
    } else {
      setRoundIndex((prev) => prev - 1);
      setSelections((prev) => prev.slice(0, -1));
    }
  };

  if (step === 'welcome') {
    return (
      <section className="max-w-2xl mx-auto rounded-3xl bg-[#151D2A]/90 border border-white/[0.10] p-7 sm:p-12 text-center space-y-6 shadow-starlight-lg backdrop-blur-xl">
        {onBack && (
          <div className="flex justify-start">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-body-xs text-text-muted hover:text-[#D3A48D] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          </div>
        )}

        <div className="inline-flex items-center gap-2 text-[11px] font-sans uppercase tracking-[0.22em] text-[#D3A48D] font-semibold">
          <span
            aria-hidden="true"
            className="w-3.5 h-3.5 inline-block bg-[#D3A48D]"
            style={{
              WebkitMaskImage: `url(${MOON_MOTIF_URL})`,
              maskImage: `url(${MOON_MOTIF_URL})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
            }}
          />
          <span>First Light 2027 · Sensory Check-In</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl text-[#F2E9D2] font-normal leading-tight">
          Tap Your Way Into 2027
        </h1>

        <div className="flex items-center justify-center gap-3 max-w-[180px] mx-auto" aria-hidden="true">
          <span className="flex-1 h-px bg-[#F2E9D2]/15" />
          <span
            className="w-3.5 h-3.5 inline-block bg-[#D3A48D]/85"
            style={{
              WebkitMaskImage: `url(${MOON_MOTIF_URL})`,
              maskImage: `url(${MOON_MOTIF_URL})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
            }}
          />
          <span className="flex-1 h-px bg-[#F2E9D2]/15" />
        </div>

        <p className="font-sans text-body-md sm:text-[16.5px] leading-[1.75] text-[#F2E9D2]/85 max-w-xl mx-auto">
          Let’s tap our way into 2027 and see what is beckoning to you. There are 7 screens ahead.
          On each one, just pick the very first card you spot—whatever catches your eye right away.
          Take no time, no analyzing. Go on, tap through and see what it shows you. Ready?
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#D3A48D] hover:bg-[#DFB759] text-[#0B1018] font-semibold text-[15px] transition-all shadow-gold-subtle cursor-pointer"
          >
            Let’s go
          </button>
        </div>
      </section>
    );
  }

  if (step === 'quiz') {
    const current = VIBE_ROUNDS[roundIndex];
    const progressPct = Math.round(((roundIndex + 1) / VIBE_ROUNDS.length) * 100);

    return (
      <section className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <button
            type="button"
            onClick={handleStepBack}
            className="justify-self-start inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-full bg-[#151D2A]/80 border border-white/[0.12] text-[12.5px] text-[#F2E9D2]/85 hover:border-[#DFB759]/50 transition-colors cursor-pointer touch-manipulation"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{roundIndex === 0 ? 'Welcome' : 'Back'}</span>
          </button>

          <span className="text-[11.5px] font-sans uppercase tracking-[0.2em] text-[#D3A48D] font-semibold text-center whitespace-nowrap">
            {current.round} of {VIBE_ROUNDS.length}
          </span>

          <span aria-hidden="true" />
        </div>

        <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#D3A48D] to-[#DFB759] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="text-center space-y-1.5 pt-1">
          <h2 className="font-display italic text-2xl sm:text-4xl text-[#F2E9D2] font-normal">
            {current.prompt}
          </h2>
          <p className="text-[13px] text-text-muted">Pick the first card that catches your eye.</p>
        </div>

        {/* 5 Clean 1:1 Cards — Zero Text Overlays */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3.5">
          {current.order.map((element, idx) => {
            const key = `${roundIndex}-${element}`;
            const roundNum = roundIndex + 1;
            const candidates = [
              `${assetBasePath}/cards/r${roundNum}%20${element}.png`,
              `${assetBasePath}/cards/r${roundNum}%20${element}.jpg`,
              `${assetBasePath}/cards/r${roundNum}-${element}.png`,
              `${assetBasePath}/cards/r${roundNum}-${element}.jpg`,
              `${assetBasePath}/cards/r${roundNum}%20${element}.jpeg`,
              `${assetBasePath}/cards/r${roundNum}-${element}.jpeg`,
              `${assetBasePath}/cards/r${roundNum}%20${element}.webp`,
              `${assetBasePath}/cards/r${roundNum}-${element}.webp`,
            ];
            const attemptIdx = cardCandidateIdx[key] ?? 0;
            const result = ELEMENT_RESULTS[element];
            const showFallbackGradient = attemptIdx >= candidates.length;

            return (
              <button
                key={key}
                type="button"
                onClick={() => handleSelectCard(element)}
                aria-label={current.descriptions[element]}
                className={`group relative aspect-square w-full min-h-[120px] rounded-2xl overflow-hidden border border-white/[0.14] hover:border-[#DFB759] bg-[#151D2A] shadow-starlight transition-all duration-200 active:scale-[0.97] sm:hover:-translate-y-1 cursor-pointer touch-manipulation ${
                  idx === 4 ? 'col-span-2 max-w-[calc(50%-5px)] mx-auto sm:col-span-1 sm:max-w-none sm:mx-0' : ''
                }`}
              >
                {showFallbackGradient ? (
                  <div
                    className="w-full h-full"
                    style={{
                      background: `linear-gradient(160deg, ${result.palette.top} 0%, ${result.palette.mid} 55%, ${result.palette.bottom} 100%)`,
                    }}
                  />
                ) : (
                  <img
                    src={candidates[attemptIdx]}
                    alt={current.descriptions[element]}
                    onError={() =>
                      setCardCandidateIdx((prev) => ({
                        ...prev,
                        [key]: (prev[key] ?? 0) + 1,
                      }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>
    );
  }

  // Screen 3: Element Reveal & Wallpaper Card Download
  const winningId = resolveWinningElement(selections);
  const result = ELEMENT_RESULTS[winningId];
  const wallpaperUrl =
    wallpaperStatus === 'jpg'
      ? `${assetBasePath}/wallpapers/${winningId}.jpg`
      : `${assetBasePath}/wallpapers/${winningId}.png`;

  return (
    <section className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      <header className="text-center space-y-2.5">
        <div className="inline-flex items-center gap-2 text-[11px] font-sans uppercase tracking-[0.2em] text-[#D3A48D] font-semibold">
          <span
            aria-hidden="true"
            className="w-3.5 h-3.5 inline-block bg-[#D3A48D]"
            style={{
              WebkitMaskImage: `url(${MOON_MOTIF_URL})`,
              maskImage: `url(${MOON_MOTIF_URL})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
            }}
          />
          <span>Your 2027 Vibe Check Result</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl text-[#F2E9D2] font-normal">
          Here is what you’re tuning into for 2027…
        </h1>
        <div className="flex items-center justify-center gap-3 max-w-[180px] mx-auto pt-0.5" aria-hidden="true">
          <span className="flex-1 h-px bg-[#F2E9D2]/15" />
          <span
            className="w-3.5 h-3.5 inline-block bg-[#D3A48D]/85"
            style={{
              WebkitMaskImage: `url(${MOON_MOTIF_URL})`,
              maskImage: `url(${MOON_MOTIF_URL})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
            }}
          />
          <span className="flex-1 h-px bg-[#F2E9D2]/15" />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Antique Cream Editorial Card */}
        <article className="md:col-span-7 order-2 md:order-1 rounded-3xl bg-[#F2E9D2] text-[#151D2A] p-6 sm:p-9 border border-[#EDE2C9]/70 shadow-starlight-lg space-y-5">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#151D2A] text-[#F2E9D2] text-[11px] font-mono uppercase tracking-[0.18em] font-semibold">
            {result.badge}
          </span>

          <h2 className="font-display text-2xl sm:text-3xl text-[#151D2A] font-normal leading-snug">
            Here is what you’re tuning into for 2027
          </h2>

          <div className="space-y-4 font-sans text-[15.5px] leading-[1.75] text-[#182931]/90">
            {result.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#E2E8DE] border-l-4 border-[#6A3F2D] text-[13.5px] leading-relaxed text-[#151D2A]">
            If you’d love this as your phone wallpaper, share a screenshot on your Stories and tag us
            — we’ll send the clean lock-screen version straight to your DMs.
          </div>

          <div className="pt-3 border-t border-[#151D2A]/12 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() =>
                downloadWallpaperPostcardPng(
                  winningId,
                  wallpaperStatus !== 'svg' ? wallpaperImgRef.current : null
                )
              }
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#151D2A] hover:bg-[#1E293B] text-[#F2E9D2] text-[13px] font-semibold transition-colors cursor-pointer touch-manipulation"
            >
              <Download className="w-4 h-4 text-[#DFB759]" />
              <span>Download 2027 Card</span>
            </button>

            <button
              type="button"
              onClick={handleStart}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E5DEC9] hover:bg-[#dcd3bb] border border-[#151D2A]/20 text-[#151D2A] text-[13px] font-semibold transition-colors cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
          </div>
        </article>

        {/* 9:16 Vertical Wallpaper Preview */}
        <aside className="md:col-span-5 order-1 md:order-2 flex flex-col items-center gap-3">
          <div className="w-full max-w-[260px] md:max-w-[290px] aspect-[9/16] rounded-3xl overflow-hidden border border-white/[0.16] shadow-starlight-lg bg-[#151D2A] relative">
            {wallpaperStatus !== 'svg' ? (
              <>
                <img
                  ref={wallpaperImgRef}
                  src={wallpaperUrl}
                  alt={`${result.badge} Wallpaper`}
                  onError={() =>
                    setWallpaperStatus((prev) => (prev === 'png' ? 'jpg' : 'svg'))
                  }
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 pt-14 pb-5 px-5 bg-gradient-to-t from-[#0B1018]/90 via-[#0B1018]/70 to-transparent text-center space-y-1.5 pointer-events-none">
                  <span
                    className="block text-[9.5px] font-mono uppercase tracking-[0.24em] font-semibold"
                    style={{ color: result.palette.accent }}
                  >
                    {result.badge}
                  </span>
                  <p className="font-display italic text-[17px] leading-snug text-[#F2E9D2]">
                    {result.cardLine}
                  </p>
                  <span className="block text-[8.5px] font-mono tracking-[0.22em] text-[#F2E9D2]/55 uppercase pt-0.5">
                    Moonlight Voyages
                  </span>
                </div>
              </>
            ) : (
              <div
                className="w-full h-full flex flex-col justify-end p-6 text-center relative"
                style={{
                  background: `linear-gradient(180deg, ${result.palette.top} 0%, ${result.palette.mid} 55%, ${result.palette.bottom} 100%)`,
                }}
              >
                <div className="space-y-3 bg-[#0B1018]/40 rounded-2xl p-5 backdrop-blur-sm border border-white/[0.08]">
                  <span
                    className="block text-[10px] font-mono uppercase tracking-[0.22em]"
                    style={{ color: result.palette.accent }}
                  >
                    {result.badge}
                  </span>
                  <p className="font-display italic text-[19px] leading-snug text-[#F2E9D2]">
                    {result.cardLine}
                  </p>
                  <span className="block text-[9px] font-mono tracking-[0.2em] text-[#F2E9D2]/60 uppercase">
                    Moonlight Voyages
                  </span>
                </div>
              </div>
            )}
          </div>
          <span className="text-[11.5px] text-text-muted text-center">
            9:16 Phone Wallpaper Preview · Calm top 30% safe zone for clock
          </span>
        </aside>
      </div>
    </section>
  );
};

export default FiveElementVibeCheck;
