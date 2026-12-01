import { TechIcon, techLabel } from "@/components/home/techIcons";

const groups = [
  { label: "Design", items: ["figma", "blender"] },
  { label: "Motion & 3D", items: ["gsap", "motion", "three", "glsl"] },
  {
    label: "Build",
    items: ["react", "nextjs", "astro", "tailwind", "framer", "sanity"],
  },
];

export function TechStack() {
  return (
    <section className="mt-12 flex w-full flex-col gap-8">
      <h2 className="text-3xl font-bold xl:text-4xl">
        What I work in<span className="text-accent">.</span>
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {groups.map(({ label, items }) => (
          <div key={label} className="border-text-300 border-t pt-4">
            <h3 className="text-text-400 text-[0.62rem] font-medium tracking-[0.18em] uppercase lg:text-[0.7rem] lg:tracking-[0.2em]">
              {label}
            </h3>
            <ul className="mt-4 grid grid-flow-col grid-cols-2 grid-rows-3 gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-lg font-medium tracking-tight"
                >
                  <TechIcon name={item} className="text-text-500 size-5" />
                  {techLabel(item)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
