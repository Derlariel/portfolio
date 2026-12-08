"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import type { ActivityAlbum } from "@/data/activities";

export function ActivityAlbumCard({ album, wide }: { album: ActivityAlbum; wide: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const titleId = useId();
  const cover = album.photos[0];
  const current = index === null ? null : album.photos[index];
  const count = album.photos.length;

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!dialog.current || typeof dialog.current.showModal !== "function") return;
    event.preventDefault();
    setIndex(0);
    dialog.current.showModal();
  }

  function shift(offset: number) {
    setIndex((selected) => ((selected ?? 0) + offset + count) % count);
  }

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    shift(event.key === "ArrowRight" ? 1 : -1);
  }

  return (
    <article className="album">
      <a className="album-link" href={cover.src} onClick={open} ref={trigger}>
        <div className="album-image">
          <Image
            src={cover.src}
            alt=""
            fill
            sizes={wide ? "(max-width: 640px) 92vw, (max-width: 1500px) 48vw, 660px" : "(max-width: 640px) 92vw, (max-width: 1500px) 33vw, 435px"}
          />
        </div>
        <div className="album-content">
          <div>
            <h4>{album.title}</h4>
            <p>{album.description}</p>
            <span className="album-count">{count} photos</span>
          </div>
          <span className="album-arrow" aria-hidden="true">↗</span>
        </div>
      </a>
      <dialog
        className="album-dialog"
        aria-labelledby={titleId}
        ref={dialog}
        onClose={() => { setIndex(null); trigger.current?.focus({ preventScroll: true }); }}
        onKeyDown={handleKey}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      >
        <div className="album-dialog-content">
          <div className="album-dialog-header">
            <h4 id={titleId}>{album.title}</h4>
            <button type="button" aria-label="Close photo gallery" onClick={() => dialog.current?.close()}>×</button>
          </div>
          {current && (
            <div className="album-slide" aria-live="polite">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(max-width: 750px) 92vw, 740px"
              />
              <p>{current.alt}</p>
            </div>
          )}
          <div className="album-controls">
            <button type="button" aria-label="Previous photo" onClick={() => shift(-1)}>←</button>
            <span aria-live="polite">{(index ?? 0) + 1} / {count}</span>
            <button type="button" aria-label="Next photo" onClick={() => shift(1)}>→</button>
          </div>
        </div>
      </dialog>
    </article>
  );
}
