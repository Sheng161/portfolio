import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, Maximize2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { PortfolioProject } from "../data/projects";
import Lightbox from "./Lightbox";

type ProjectCarouselProps = {
  projects: PortfolioProject[];
};

const wrapIndex = (index: number, length: number) => (index + length) % length;

export default function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const activeProject = projects[activeIndex];

  const visibleProjects = useMemo(() => {
    const seen = new Set<number>();

    return [-1, 0, 1].flatMap((offset) => {
      if (projects.length === 0) {
        return [];
      }

      const index = wrapIndex(activeIndex + offset, projects.length);

      if (seen.has(index)) {
        return [];
      }

      seen.add(index);

      return [{ project: projects[index], index, offset }];
    });
  }, [activeIndex, projects]);

  useEffect(() => {
    if (projects.length < 2) {
      return;
    }

    [activeIndex - 1, activeIndex + 1].forEach((index) => {
      const image = new Image();
      image.src = projects[wrapIndex(index, projects.length)].cover;
    });
  }, [activeIndex, projects]);

  const move = (direction: number) => {
    if (projects.length === 0) {
      return;
    }

    setActiveIndex((current) => wrapIndex(current + direction, projects.length));
  };

  if (projects.length === 0) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.055] p-8 text-center text-white/68 backdrop-blur-md">
        Папка assets пока не содержит изображений. Добавь PNG, JPG, WEBP или AVIF в подпапки
        проектов.
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-neon-cyan/80">
          Автогалерея
        </p>
        <h1 className="mt-5 text-balance text-4xl font-black tracking-normal sm:text-6xl">
          Мои проекты
        </h1>
      </div>

      <div className="relative mx-auto mt-10 min-h-[500px] max-w-6xl overflow-hidden sm:mt-12 sm:min-h-[600px]">
        <motion.div
          className="absolute inset-0"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.04}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (info.offset.x < -70 || info.velocity.x < -420) {
              move(1);
            }

            if (info.offset.x > 70 || info.velocity.x > 420) {
              move(-1);
            }
          }}
        >
          {visibleProjects.map(({ project, index, offset }) => {
            const isActive = offset === 0;
            const x = offset === 0 ? "-50%" : `calc(-50% + ${offset * 56}%)`;

            return (
              <motion.article
                key={project.id}
                initial={false}
                className="absolute left-1/2 top-0 w-[82vw] max-w-[820px] will-change-transform [contain:layout_paint]"
                animate={{
                  x,
                  scale: isActive ? 1 : 0.8,
                  zIndex: 20 - Math.abs(offset),
                  opacity: isActive ? 1 : 0.28
                }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backfaceVisibility: "hidden",
                  pointerEvents: isActive ? "auto" : "none"
                }}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="group block w-full overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/[0.055] p-2 text-left shadow-xl shadow-black/35 backdrop-blur-md transition duration-200 hover:border-neon-cyan/50"
                  aria-label={`Открыть проект ${project.title}`}
                  tabIndex={isActive ? 0 : -1}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-black/30">
                    <img
                      src={project.cover}
                      alt={project.title}
                      loading={index === activeIndex ? "eager" : "lazy"}
                      decoding="async"
                      fetchPriority={isActive ? "high" : "low"}
                      draggable={false}
                      sizes="(min-width: 1024px) 820px, 82vw"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/74 via-black/8 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white/58">
                          <Images className="h-4 w-4" />
                          {project.images.length} screen
                        </p>
                        <h2 className="mt-2 line-clamp-2 break-words text-2xl font-black leading-tight text-white sm:text-4xl">
                          {project.title}
                        </h2>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/16 bg-white/12 text-white backdrop-blur-md transition duration-200 group-hover:scale-105 group-hover:border-neon-lime/70">
                        <Maximize2 className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </button>

                {isActive && (
                  <div className="mx-auto mt-5 max-w-2xl text-center">
                    {project.description && (
                      <p className="text-sm leading-7 text-white/66 sm:text-base">
                        {project.description}
                      </p>
                    )}
                    <div className={["flex flex-wrap justify-center gap-2", project.description ? "mt-5" : "mt-0"].join(" ")}>
                      {project.images.slice(0, 6).map((image, imageIndex) => (
                        <button
                          key={image.originalPath}
                          type="button"
                          onClick={() => setLightboxIndex(imageIndex)}
                          className="h-14 w-20 overflow-hidden rounded-xl border border-white/10 bg-white/5 transition duration-200 hover:scale-105 hover:border-neon-cyan/60 sm:h-16 sm:w-24"
                          aria-label={`Открыть скриншот ${imageIndex + 1}`}
                        >
                          <img
                            src={image.src}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            sizes="96px"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 top-[34%] z-40 flex -translate-y-1/2 justify-between px-1 sm:px-8">
          <button
            type="button"
            onClick={() => move(-1)}
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white backdrop-blur-md transition duration-200 hover:scale-105 hover:border-neon-cyan/70 hover:bg-white/15"
            aria-label="Предыдущий проект"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/10 text-white backdrop-blur-md transition duration-200 hover:scale-105 hover:border-neon-rose/70 hover:bg-white/15"
            aria-label="Следующий проект"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-2 flex justify-center gap-2">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={[
              "h-2.5 rounded-full transition-all",
              index === activeIndex ? "w-10 bg-white" : "w-2.5 bg-white/24 hover:bg-white/55"
            ].join(" ")}
            aria-label={`Перейти к проекту ${project.title}`}
          />
        ))}
      </div>

      {activeProject && (
        <Lightbox
          images={activeProject.images}
          activeIndex={lightboxIndex}
          title={activeProject.title}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </section>
  );
}
