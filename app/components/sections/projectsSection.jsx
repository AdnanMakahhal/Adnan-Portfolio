"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import { Github, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data";
import SliderCounter from "@/components/ui/sliderCounter";
import "swiper/css";

const tagIcons = {
  React: "react",
  "Next.js": "nextjs",
  "Node.js": "nodejs",
  "Tailwind CSS": "tailwind",
  TypeScript: "ts",
  Supabase: "supabase",
  Redux: "redux",
  HTML: "html",
  CSS: "css",
  JavaScript: "js",
  TypeScript: "ts",
  Ticktor: "/icons/ticktor.svg",
  PHP: "php",
  XAMPP: "/icons/xampp.svg",
  SQL: "/icons/sql.svg",
  MySQL: "mysql",
  Neon: "/icons/neon.svg",
  PostgreSQL: "postgres",
  Prisma: "prisma",
  Docker: "docker",
  Playwright: "/icons/playwright.svg",
  Stripe: "/icons/stripe.svg",
  "Styled Components": "styledcomponents",
};
function ProjectCover({ project }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`project-art cover-${project.cover}`}>
      {(!project.image || failed) && (
        <div className="cover-artwork" aria-hidden="true">
          <strong>{project.title}</strong>
          <div className="cover-shape" />
        </div>
      )}
      {project.image && !failed && (
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          unoptimized
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          onError={() => setFailed(true)}
          className="project-preview-image"
        />
      )}
    </div>
  );
}
export default function ProjectsSection() {
  const swiperRef = useRef(null);
  const [position, setPosition] = useState({
    start: true,
    end: false,
    index: 0,
    visible: 1,
  });
  const updatePosition = (swiper) =>
    setPosition({
      start: swiper.isBeginning,
      end: swiper.isEnd,
      index: swiper.activeIndex,
      visible: Math.max(
        1,
        Math.floor(Number(swiper.params.slidesPerView) || 1),
      ),
    });
  return (
    <section id="projects" className="viewport-section selected-work">
      <div className="work-heading">
        <div>
          <h2>
            Built with purpose<span>.</span>
          </h2>
        </div>
        <div className="project-header-controls">
          <SliderCounter
            current={Math.min(
              position.index + position.visible,
              projects.length,
            )}
            total={projects.length}
            label="Projects"
          />
          <div className="slider-arrows">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={position.start}
              aria-label="Previous projects"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              disabled={position.end}
              aria-label="Next projects"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
      <Swiper
        modules={[A11y, Keyboard]}
        slidesPerView={1}
        spaceBetween={24}
        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
        keyboard={{ enabled: true, onlyInViewport: true }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updatePosition(swiper);
        }}
        onSlideChange={updatePosition}
        onBreakpoint={updatePosition}
        onResize={updatePosition}
        className="projects-swiper"
        aria-label="Selected projects"
      >
        {projects.map((project, index) => (
          <SwiperSlide key={project.title}>
            <article className="project-card">
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-frame"
                  aria-label={`Visit ${project.title} website`}
                >
                  <ProjectCover project={project} index={index} />
                  <span className="project-hover">
                    <span className="project-open-circle">
                      <ArrowUpRight size={28} />
                    </span>
                    <span>Visit website</span>
                  </span>
                </a>
              ) : (
                <div className="project-frame">
                  <ProjectCover project={project} index={index} />
                </div>
              )}
              <div className="project-stack">
                <div
                  className="stack-icons"
                  aria-label={`Built with ${project.tags.join(", ")}`}
                >
                  {project.tags
                    .filter((tag) => tagIcons[tag])
                    .map((tag) => (
                      <span className="stack-icon" key={tag} title={tag}>
                        {tagIcons[tag] ? (
                          <Image
                            src={
                              tagIcons[tag].startsWith("/")
                                ? tagIcons[tag]
                                : `https://skillicons.dev/icons?i=${tagIcons[tag]}&theme=light`
                            }
                            width={27}
                            height={27}
                            unoptimized
                            alt={tag}
                          />
                        ) : null}
                      </span>
                    ))}
                </div>
                {project.github && (
                  <a
                    className="github-link"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View source on GitHub"
                  >
                    <Github size={20} />
                  </a>
                )}
              </div>
              <div className="project-title">
                <h3>{project.title}</h3>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
