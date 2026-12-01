import Image from "next/image";
import { TechIcon, techLabel } from "@/components/home/techIcons";

export function FeaturedProject({
  link,
  imgSrc,
  imgAlt,
  title,
  tech,
  children,
}) {
  return (
    <a
      href={link}
      target="_blank"
      className="group w-full snap-start snap-always grid-cols-12 lg:grid lg:h-[calc(100svh-7.5rem)] lg:grid-rows-2 xl:grid-rows-3"
    >
      <Image
        src={imgSrc}
        alt={imgAlt}
        width={1920}
        height={1080}
        className="xl:row-span- rounded-2xl object-cover transition-transform duration-300 ease-in-out group-hover:scale-105 lg:col-span-8 lg:col-start-3 2xl:col-start-5"
      />
      <div className="mt-6 lg:col-span-4 lg:col-start-2 lg:row-start-2 lg:mt-0 xl:row-start-3 2xl:col-span-5 2xl:col-start-3">
        <h3 className="group-hover:text-accent text-3xl font-black transition-colors duration-300 ease-in-out lg:text-5xl 2xl:text-7xl">
          {title}
        </h3>
        {tech?.length > 0 && (
          <ul className="text-text-500 mt-3 flex flex-wrap gap-x-3 gap-y-2 lg:mt-4">
            {tech.map((t) => (
              <li key={t} title={techLabel(t)}>
                <TechIcon name={t} className="size-5" />
                <span className="sr-only">{techLabel(t)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-2 flex flex-col gap-2 text-pretty lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:mt-0 xl:row-start-3 2xl:col-span-4 2xl:col-start-9 2xl:text-xl">
        {children}
        {children && (
          <>
            <br />
            <span className="text-text-500 group-hover:text-text mt-4 inline-flex items-center gap-3 text-[0.65rem] font-medium tracking-[0.2em] uppercase transition-colors duration-300 ease-in-out sm:text-xs sm:tracking-[0.24em] lg:text-sm lg:tracking-[0.28em]">
              <span>Click to visit</span>
              <span className="text-accent" aria-hidden="true">
                →
              </span>
            </span>
          </>
        )}
      </p>
    </a>
  );
}
