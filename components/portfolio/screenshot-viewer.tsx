"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { StoryImage } from "@/lib/case-studies";
import {
  SPORTLYNK_SCREEN_CATEGORIES,
  sportlynkScreenshots,
  type SportLynkScreenCategory,
  type SportLynkScreenshot,
} from "@/lib/sportlynk-screenshots";
import styles from "./screenshot-viewer.module.css";

type ViewerImage = Pick<StoryImage, "src" | "width" | "height" | "alt" | "caption">;

function ScreenshotImage({
  image,
  sizes,
  priority = false,
  loading,
  className,
}: {
  image: ViewerImage;
  sizes: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`${styles.imageFallback} ${className ?? ""}`} role="img" aria-label={image.alt}>
        <span>{image.caption}</span>
        <small>Screenshot unavailable</small>
      </div>
    );
  }

  return (
    <Image
      key={image.src}
      className={className}
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      sizes={sizes}
      priority={priority}
      loading={loading}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

function useModalDialog(onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onCloseRef.current();
    };
    dialog.addEventListener("cancel", handleCancel);

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
      window.requestAnimationFrame(() => {
        if (opener?.isConnected) opener.focus({ preventScroll: true });
      });
    };
  }, []);

  return dialogRef;
}

function useSwipe(step: (direction: -1 | 1) => void) {
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null);
  return {
    onPointerDown(event: React.PointerEvent<HTMLElement>) {
      if (event.pointerType === "mouse") return;
      swipe.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    },
    onPointerUp(event: React.PointerEvent<HTMLElement>) {
      const start = swipe.current;
      swipe.current = null;
      if (!start || start.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) < 44 || Math.abs(dx) <= Math.abs(dy)) return;
      step(dx < 0 ? 1 : -1);
    },
    onPointerCancel() {
      swipe.current = null;
    },
  };
}

function isBackdropClick(event: React.MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;
  const rect = event.currentTarget.getBoundingClientRect();
  return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
}

export function ScreenshotLightbox({
  images,
  index,
  onIndexChange,
  onClose,
  title = "Screenshot viewer",
}: {
  images: readonly ViewerImage[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  title?: string;
}) {
  const dialogRef = useModalDialog(onClose);
  const total = images.length;
  const safeIndex = total > 0 ? ((index % total) + total) % total : 0;
  const image = images[safeIndex];
  const step = (direction: -1 | 1) => {
    if (total < 2) return;
    onIndexChange((safeIndex + direction + total) % total);
  };
  const swipeHandlers = useSwipe(step);

  if (!image) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={title}
      onClick={event => {
        if (isBackdropClick(event)) onClose();
      }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
      }}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.kicker}>Screenshot viewer</span>
            <span className={styles.title} aria-live="polite">
              {String(safeIndex + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
            </span>
          </div>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close screenshot viewer" autoFocus>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <div className={styles.viewerLayout}>
          <div className={styles.viewerStage} {...swipeHandlers}>
            <ScreenshotImage key={image.src} image={image} className={styles.viewerImage} sizes="(max-width: 767px) 94vw, 76vw" priority />
          </div>
          <div className={styles.viewerFooter}>
            <button type="button" className={styles.stepButton} onClick={() => step(-1)} aria-label="Previous screenshot" disabled={total < 2}>
              <ChevronLeft size={19} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <p className={styles.caption}>{image.caption}</p>
            <button type="button" className={styles.stepButton} onClick={() => step(1)} aria-label="Next screenshot" disabled={total < 2}>
              <span>Next</span>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function SportLynkScreenshotExplorer({ onClose }: { onClose: () => void }) {
  const dialogRef = useModalDialog(onClose);
  const [category, setCategory] = useState<"all" | SportLynkScreenCategory>("all");
  const [viewIndex, setViewIndex] = useState<number | null>(null);
  const [lastSelected, setLastSelected] = useState<string | null>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const visible: SportLynkScreenshot[] =
    category === "all" ? [...sportlynkScreenshots] : sportlynkScreenshots.filter(screen => screen.categories.includes(category));
  const activeIndex = viewIndex != null && visible.length > 0 ? Math.min(visible.length - 1, Math.max(0, viewIndex)) : null;
  const activeImage = activeIndex != null ? visible[activeIndex] : null;
  const viewing = activeImage != null;

  useEffect(() => {
    if (viewing) {
      backButtonRef.current?.focus({ preventScroll: true });
    } else if (lastSelected) {
      const thumb = dialogRef.current?.querySelector<HTMLButtonElement>(`[data-thumb-id="${lastSelected}"]`);
      thumb?.focus({ preventScroll: true });
    }
  }, [viewing, lastSelected, dialogRef]);
  const step = (direction: -1 | 1) => {
    if (activeIndex == null || visible.length < 2) return;
    setViewIndex((activeIndex + direction + visible.length) % visible.length);
  };
  const swipeHandlers = useSwipe(step);

  const closeViewer = () => setViewIndex(null);

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${styles.explorerDialog}`}
      aria-label="SportLynk screenshot explorer"
      onClick={event => {
        if (isBackdropClick(event)) onClose();
      }}
      onKeyDown={event => {
        if (activeIndex == null) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
      }}
    >
      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.heading}>
            <span className={styles.kicker}>SportLynk · Genuine application screens</span>
            {activeImage && activeIndex != null ? (
              <span className={styles.title} aria-live="polite">
                {activeImage.caption} <small>{activeIndex + 1} of {visible.length}</small>
              </span>
            ) : (
              <span className={styles.title}>
                Explore the product <small>{sportlynkScreenshots.length} screens</small>
              </span>
            )}
          </div>
          <button type="button" className={styles.closeButton} onClick={onClose} aria-label="Close screenshot explorer" autoFocus>
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {activeImage && activeIndex != null ? (
          <div className={styles.viewerLayout}>
            <div className={styles.viewerTopLine}>
              <button ref={backButtonRef} type="button" className={styles.backButton} onClick={closeViewer}>
                <ArrowLeft size={17} aria-hidden="true" />
                <span>All screens</span>
              </button>
              <span className={styles.viewerCounter} aria-live="polite">
                {activeIndex + 1} of {visible.length}
              </span>
            </div>
            <div className={styles.viewerStage} {...swipeHandlers}>
              <ScreenshotImage key={activeImage.src} image={activeImage} className={styles.viewerImage} sizes="(max-width: 767px) 94vw, 78vw" priority />
            </div>
            <div className={styles.viewerFooter}>
              <button type="button" className={styles.stepButton} onClick={() => step(-1)} aria-label="Previous screenshot" disabled={visible.length < 2}>
                <ChevronLeft size={19} aria-hidden="true" />
                <span>Previous</span>
              </button>
              <p className={styles.caption}>{activeImage.caption}</p>
              <button type="button" className={styles.stepButton} onClick={() => step(1)} aria-label="Next screenshot" disabled={visible.length < 2}>
                <span>Next</span>
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.categories} role="group" aria-label="Filter screenshots by product area">
              {SPORTLYNK_SCREEN_CATEGORIES.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={styles.category}
                  aria-pressed={category === item.id}
                  onClick={() => {
                    setCategory(item.id);
                    setViewIndex(null);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className={styles.explorerBody}>
              <div key={category} className={styles.grid}>
                {visible.map((screen, index) => (
                  <button
                    key={screen.id}
                    type="button"
                    className={styles.thumb}
                    data-thumb-id={screen.id}
                    data-selected={lastSelected === screen.id ? "true" : "false"}
                    data-device={screen.device}
                    onClick={() => {
                      setLastSelected(screen.id);
                      setViewIndex(index);
                    }}
                    aria-label={`Open ${screen.caption} at full size`}
                  >
                    <span className={styles.thumbMedia}>
                      <ScreenshotImage
                        image={screen}
                        sizes="(max-width: 600px) 44vw, (max-width: 1000px) 30vw, 190px"
                        loading="lazy"
                      />
                    </span>
                    <span className={styles.thumbCaption}>{screen.caption}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
