"use client";

import { X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useId, useRef } from "react";
import styles from "./education.module.css";

export default function CertificatePreview({ image, title, year }: { image: StaticImageData; title: string; year: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className={styles.certificateImage}
        aria-label={`View ${title} certificate (${year})`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Image src={image} alt="" sizes="104px" />
      </button>
      <dialog
        ref={dialog}
        className={styles.certificateDialog}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.certificateDialogPanel}>
          <header className={styles.certificateDialogHeader}>
            <h2 id={titleId}>{title} <span>({year})</span></h2>
            <button type="button" aria-label="Close certificate preview" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          <div className={styles.certificateDialogImage}>
            <Image src={image} alt={`${title} certificate`} fill sizes="(max-width: 760px) 90vw, 720px" />
          </div>
        </div>
      </dialog>
    </>
  );
}
