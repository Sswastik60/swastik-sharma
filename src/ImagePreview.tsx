import { useLayoutEffect, useRef, useId } from "react";
import * as m from "framer-motion/m";
import { previewLabels } from "./content";
import "./ImagePreview.css";

type PreviewImage = {
  name: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

export function ImagePreview({
  item,
  close,
  openOriginal = false,
}: {
  item: PreviewImage;
  close: () => void;
  openOriginal?: boolean;
}) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const viewer = dialog.current!;
    viewer.showModal();
    return () => viewer.close();
  }, []);
  return (
    <m.dialog
      className="image-preview"
      ref={dialog}
      data-lenis-prevent
      aria-labelledby={titleId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <m.div
        className="preview-paper"
        initial={{ scale: 0.94, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 8 }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
      >
        <div className="preview-caption">
          <h3 id={titleId}>{item.name}</h3>
          {openOriginal && (
            <a
              href={item.image}
              aria-label={previewLabels.original}
              title={previewLabels.original}
              target="_blank"
              rel="noopener"
            >
              <svg aria-hidden viewBox="0 0 24 24">
                <path d="M10 5H4v15h15v-6m-8-1 9-9m-7 0h7v7" />
              </svg>
            </a>
          )}
          <button
            type="button"
            aria-label={previewLabels.close}
            onClick={close}
          >
            ×
          </button>
        </div>
        <img
          src={item.image}
          width={item.width}
          height={item.height}
          alt={item.alt}
        />
      </m.div>
    </m.dialog>
  );
}
