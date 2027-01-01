"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, CalendarCheck, Cloud, Cpu, Database, MapPin, Radio, RefreshCw, Trophy, Users } from "lucide-react";
import type { FlagshipProject } from "@/lib/flagship-projects";
import styles from "./about-work.module.css";

const sportLayers = [
  { id: "venues", label: "Venues", title: "Discover grounds", detail: "Courts, maps and availability", icon: MapPin },
  { id: "players", label: "Players", title: "Players & teams", detail: "Profiles, squads and invites", icon: Users },
  { id: "matches", label: "Matches", title: "Matchmaking", detail: "Challenges and competitions", icon: Trophy },
  { id: "bookings", label: "Bookings", title: "Hold & confirm", detail: "Expiring holds, payments, wallet", icon: CalendarCheck },
] as const;

export function SportLynkPreview() {
  const [activeLayer, setActiveLayer] = useState(0);
  return (
    <div className={`sportlynk-preview ${styles.sportPreview}`} data-sport-active={activeLayer}>
      <div className="sportlynk-preview-top">
        <span translate="no">SportLynk<ArrowUpRight className="sportlynk-mark" size={22} aria-hidden="true" /></span>
        <span>Play. Connect. Compete.</span>
      </div>
      <div className={styles.scenePerspective}>
        <div className={styles.sceneScroll} data-work-3d>
          <div className={styles.tiltPlane} data-work-tilt>
            <div className={`${styles.depthStage} ${styles.sportStage}`} data-device-stage>
              <div className={styles.sportGrid} aria-hidden="true" />
              <div className={styles.sportCourt} role="img" aria-label="Conceptual sports-court drawing for SportLynk; not an application screenshot.">
                <svg viewBox="0 0 600 340" fill="none" aria-hidden="true">
                  <path className={styles.courtLine} d="M68 45h464v250H68zM91 45v250M509 45v250M68 82h464M68 258h464M300 45v250M182 82v176M418 82v176M182 170h236" />
                  <circle className={styles.courtLine} cx="300" cy="170" r="53" />
                  <circle className={styles.courtPlayer} cx="218" cy="142" r="8" />
                  <circle className={styles.courtPlayer} cx="390" cy="196" r="8" />
                  <circle className={styles.courtPlayer} cx="366" cy="122" r="6" />
                  <g className="court-ball-motion">
                    <circle className="court-ball" cx="432" cy="154" r="13" />
                    <path className="court-ball-seam" d="m422 147 20 14m-15-19c8 12 7 17-3 23" />
                  </g>
                </svg>
                <span className={styles.courtLabel}>Venue floor · concept</span>
              </div>
              <svg className={styles.sportLinks} viewBox="0 0 600 340" preserveAspectRatio="none" aria-hidden="true">
                <path d="M112 86C190 112 222 136 270 164" />
                <path d="M486 106C430 128 392 144 334 164" />
                <path d="M148 256C214 228 250 206 286 184" />
                <path d="M452 272C404 242 362 212 322 188" />
              </svg>
              {sportLayers.map((layer, index) => {
                const Icon = layer.icon;
                return (
                  <button
                    type="button"
                    key={layer.id}
                    className={styles.sportLayer}
                    data-sport-layer={layer.id}
                    data-active={activeLayer === index}
                    aria-pressed={activeLayer === index}
                    onClick={() => setActiveLayer(index)}
                    onFocus={() => setActiveLayer(index)}
                    onPointerEnter={event => { if (event.pointerType !== "touch") setActiveLayer(index); }}
                  >
                    <span className={styles.sportLayerIcon} aria-hidden="true"><Icon size={16} /></span>
                    <span><strong>{layer.title}</strong><small>{layer.detail}</small></span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="sportlynk-preview-bottom">
        <span>More room for the game.</span>
        <span>Concept illustration · Private build</span>
      </div>
    </div>
  );
}

function OfflineRail() {
  return (
    <div className={styles.techRail} role="group" aria-label="FitPilot offline synchronization flow" data-tech-rail>
      <span data-tech-step="local"><Database size={14} aria-hidden="true" />Local SQLite</span>
      <i aria-hidden="true" />
      <span data-tech-step="queue"><RefreshCw size={14} aria-hidden="true" />Outbox queue</span>
      <i aria-hidden="true" />
      <span data-tech-step="cloud"><Cloud size={14} aria-hidden="true" />Cloud sync</span>
    </div>
  );
}

function NativeRail() {
  return (
    <div className={`${styles.techRail} ${styles.nativeRail}`} role="group" aria-label="Sukoon Flutter to Android scheduling bridge" data-tech-rail>
      <span data-tech-step="local"><Cpu size={14} aria-hidden="true" />Flutter schedule</span>
      <i aria-hidden="true" />
      <span data-tech-step="queue"><Radio size={14} aria-hidden="true" />MethodChannel</span>
      <i aria-hidden="true" />
      <span data-tech-step="cloud"><CalendarCheck size={14} aria-hidden="true" />Kotlin alarms</span>
    </div>
  );
}

export function SportLynkShowcase({ images }: { images: FlagshipProject["images"] }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <div className={`${styles.showcaseVisual} ${styles.sportShowcase}`} data-work-screens data-showcase="sportlynk" data-active-screen={active}>
      <div className={styles.showcaseControls} role="group" aria-label="Explore SportLynk screens">
        {images.map((image, index) => (
          <button type="button" key={image.src} aria-pressed={active === index} onClick={() => setActive(index)}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{image.caption}
          </button>
        ))}
      </div>
      <div className={styles.sportFan} data-device-stage>
        {images.map((image, index) => {
          const landscape = image.width > image.height;
          const slot = index === active ? "active" : "idle";
          return (
            <figure
              key={image.src}
              className={`${styles.sportShot} ${landscape ? styles.sportShotWeb : styles.sportShotMobile}`}
              data-screen-index={index}
              data-screen-slot={slot}
              data-screen-hovered={hovered === index}
            >
              <button
                type="button"
                className={styles.sportShotButton}
                aria-label={`Show ${image.caption} screen`}
                aria-pressed={slot === "active"}
                onClick={() => setActive(index)}
                onFocus={() => setHovered(index)}
                onBlur={() => setHovered(current => (current === index ? null : current))}
                onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(index); }}
                onPointerLeave={event => { if (event.pointerType !== "touch") setHovered(current => (current === index ? null : current)); }}
              >
                <span className={styles.sportShotFrame}>
                  <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={image.alt}
                    sizes={landscape ? "(max-width: 599px) 84vw, 544px" : "(max-width: 599px) 42vw, 160px"}
                    loading="eager"
                  />
                </span>
              </button>
              <figcaption>{image.caption}</figcaption>
            </figure>
          );
        })}
      </div>
      <p className={styles.visualCaption}>Genuine SportLynk screens — mobile app and venue-owner web dashboard. Completed team Final Year Project; private repository.</p>
    </div>
  );
}

export function ProjectVisual({ project }: { project: FlagshipProject }) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  if (project.conceptualVisual === "sportlynk") {
    if (project.images.length > 0) return <SportLynkShowcase images={project.images} />;
    return (
      <div className={`${styles.showcaseVisual} ${styles.sportlynkVisual}`} data-work-screens data-showcase="sportlynk">
        <SportLynkPreview />
        <p className={styles.visualCaption}>SportLynk is complete; application screens are available in the case study.</p>
      </div>
    );
  }

  return (
    <div className={styles.showcaseVisual} data-work-screens data-showcase={project.slug} data-active-screen={active}>
      <div className={styles.showcaseControls} role="group" aria-label={`Explore ${project.name} screens`}>
        {project.images.map((image, index) => (
          <button type="button" key={image.src} aria-pressed={active === index} onClick={() => setActive(index)}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{image.caption}
          </button>
        ))}
      </div>
      <div className={styles.scenePerspective}>
        <div className={styles.sceneScroll} data-work-3d>
          <div className={styles.tiltPlane} data-work-tilt>
            <div className={`${styles.depthStage} ${styles.deviceStage}`} data-device={project.slug} data-device-stage>
              {project.slug === "fitpilot" && <OfflineRail />}
              {project.slug === "sukoon" && <NativeRail />}
              {project.slug === "eduverse" && <div className={styles.eduverseBackdrop} aria-hidden="true"><span data-role="Student" /><span data-role="Teacher" /><span data-role="Admin" /></div>}
              {project.images.map((image, index) => {
                const slot = index === active ? "active" : index === (active + project.images.length - 1) % project.images.length ? "prev" : "next";
                return (
                  <figure key={image.src} className={styles.deviceScreen} data-screen-index={index} data-screen-slot={slot} data-screen-hovered={hovered === index}>
                    <button
                      type="button"
                      className={styles.screenPick}
                      aria-label={`Show ${image.caption} screen`}
                      aria-pressed={slot === "active"}
                      tabIndex={slot === "active" ? -1 : 0}
                      onClick={() => setActive(index)}
                      onFocus={() => setHovered(index)}
                      onBlur={() => setHovered(current => current === index ? null : current)}
                      onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(index); }}
                      onPointerLeave={event => { if (event.pointerType !== "touch") setHovered(current => current === index ? null : current); }}
                    >
                      <span className={styles.deviceFloat}>
                        <span className={styles.phoneFrame}>
                          <Image
                            src={image.src}
                            width={image.width}
                            height={image.height}
                            alt={image.alt}
                            sizes="(max-width: 599px) 82vw, (max-width: 1023px) 38vw, 220px"
                            loading="eager"
                          />
                        </span>
                        <span className={styles.screenRole} aria-hidden="true">{image.caption}</span>
                      </span>
                    </button>
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <p className={styles.visualCaption}>Genuine {project.name} application screens.</p>
    </div>
  );
}
