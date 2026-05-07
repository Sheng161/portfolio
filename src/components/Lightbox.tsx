import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProjectImage } from "../data/projects";

type LightboxProps = {
  images: ProjectImage[];
  activeIndex: number | null;
  title: string;
  onClose: () => void;
  onChange: (index: number) => void;
};

export default function Lightbox({
  images,
  activeIndex,
  title,
  onClose,
  onChange
}: LightboxProps) {
  const activeImage = activeIndex === null ? null : images[activeIndex];

  const goTo = (direction: number) => {
    if (activeIndex === null || images.length === 0) {
      return;
    }

    onChange((activeIndex + direction + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {activeImage && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/86 p-3 backdrop-blur-md sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр проекта ${title}`}
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white backdrop-blur-xl transition hover:scale-105 hover:border-white/35"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goTo(-1);
                }}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white backdrop-blur-xl transition hover:scale-105 hover:border-neon-cyan/60 sm:left-6"
                aria-label="Предыдущий скриншот"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goTo(1);
                }}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white backdrop-blur-xl transition hover:scale-105 hover:border-neon-rose/60 sm:right-6"
                aria-label="Следующий скриншот"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <motion.img
            key={activeImage.src}
            src={activeImage.src}
            alt={`${title}: ${activeImage.fileName}`}
            className="max-h-[86vh] max-w-[94vw] rounded-xl border border-white/12 object-contain shadow-xl shadow-black"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.28 }}
            onClick={(event) => event.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
