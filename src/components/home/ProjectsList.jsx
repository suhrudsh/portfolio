"use client";

import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useRef, useState } from "react";
import { TechIcon, hasTech, techLabel } from "@/components/home/techIcons";

export default function ProjectsList({ filteredRepos }) {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollRef = useRef(null);
  const groupRefs = useRef([]);
  const username = "suhrudsh";

  // --- Chunk repos into groups of 3 ---
  const chunkedRepos = [];
  for (let i = 0; i < filteredRepos.length; i += 3) {
    chunkedRepos.push(filteredRepos.slice(i, i + 3));
  }
  const lastPage = Math.max(chunkedRepos.length - 1, 0);
  const isLeftDisabled = currentPage === 0;
  const isRightDisabled = currentPage === lastPage;

  // --- Format names ---
  const formatRepoName = (name) => {
    return name
      .replace(/-/g, " ")
      .replace(/\b(Threejs)\b/gi, "Threejs:") // add colon after "Threejs"
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  // --- Scroll logic ---
  const scrollByPage = (dir) => {
    const nextIdx = Math.max(
      0,
      Math.min(lastPage, currentPage + dir),
    );
    if (nextIdx === currentPage) return;

    groupRefs.current[nextIdx]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
    setCurrentPage(nextIdx);
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth } = scrollRef.current;
    const newPage = Math.round(scrollLeft / offsetWidth);
    if (newPage !== currentPage) {
      setCurrentPage(newPage);
    }
  };

  return (
    <section className="mt-12 flex w-full flex-col gap-8">
      <h2 className="text-3xl font-bold xl:text-4xl">
        And the rest: <br />
        smaller experiments<span className="text-accent">.</span>
      </h2>

      <div className="flex items-stretch justify-center">
        {/* Left scroll button */}
        <button
          type="button"
          disabled={isLeftDisabled}
          onClick={() => scrollByPage(-1)}
          className="bg-background text-text hover:text-accent disabled:text-text-300 disabled:hover:text-text-300 flex cursor-pointer items-center justify-center self-stretch px-4 text-2xl transition-colors disabled:cursor-not-allowed"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>

        {/* Scrollable list */}
        <ul
          ref={scrollRef}
          onScroll={handleScroll}
          className="hide-scrollbar flex snap-x snap-mandatory gap-8 overflow-x-auto py-8"
        >
          {chunkedRepos.map((group, idx) => (
            <li
              key={idx}
              ref={(el) => (groupRefs.current[idx] = el)}
              className="grid w-full shrink-0 snap-start grid-rows-3 gap-4 lg:grid-cols-3 lg:grid-rows-none"
            >
              {group.map((repo) => {
                const pageUrl =
                  repo.homepage ||
                  `https://${username}.github.io/${repo.name}/`;

                return (
                  <a
                    key={repo.id}
                    href={pageUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="group border-text-300 bg-background text-text flex grow flex-col justify-between rounded-2xl border p-6 shadow-md transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl"
                  >
                    <span className="group-hover:text-accent text-lg font-medium tracking-tight text-balance transition-colors">
                      {formatRepoName(repo.name)}
                    </span>
                    {repo.topics?.some(hasTech) && (
                      <span className="text-text-500 relative mt-3 flex flex-wrap gap-x-3 gap-y-2">
                        {repo.topics.filter(hasTech).map((t) => (
                          <span key={t} title={techLabel(t)}>
                            <TechIcon name={t} className="size-5" />
                            <span className="sr-only">{techLabel(t)}</span>
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="text-text-400 group-hover:text-text mt-4 inline-flex items-center gap-2 text-[0.58rem] font-medium tracking-[0.16em] uppercase transition-colors sm:text-[0.62rem] sm:tracking-[0.18em] lg:text-[0.7rem] lg:tracking-[0.2em]">
                      <span>Click to visit</span>
                      <span className="text-accent" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </a>
                );
              })}
            </li>
          ))}
        </ul>

        {/* Right scroll button */}
        <button
          type="button"
          disabled={isRightDisabled}
          onClick={() => scrollByPage(1)}
          className="bg-background text-text hover:text-accent disabled:text-text-300 disabled:hover:text-text-300 flex cursor-pointer items-center justify-center self-stretch px-4 text-2xl transition-colors disabled:cursor-not-allowed"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </section>
  );
}
