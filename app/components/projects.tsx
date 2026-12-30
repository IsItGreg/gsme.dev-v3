import {
  GiDirectionSigns,
  GiDragonOrb,
  GiMaze,
  GiMonaLisa,
  GiPeriscope,
  GiPiggyBank,
  GiToolbox,
} from "react-icons/gi";

const featured = [
  {
    title: "Mission Colors",
    description:
      "A small Mac app to differentiate applications in Mission Control with colors and icons.",
    repo: "mission-colors",
    Icon: GiDirectionSigns,
    iconHover: "group-hover:text-indigo-600 group-focus-within:text-indigo-600",
    hover: "hover:text-indigo-700 focus-visible:text-indigo-700",
  },
  {
    title: "Gregular Ledger",
    description:
      "A local budgeting tool designed around my preferred approach to tracking finances.",
    repo: "gregular-ledger",
    Icon: GiPiggyBank,
    iconHover: "group-hover:text-pink-500 group-focus-within:text-pink-500",
    hover: "hover:text-pink-700 focus-visible:text-pink-700",
  },
  {
    title: "ShiftView",
    description:
      "Inspired by Arc's Peek, with link previews for Dia and Chrome that keep you signed in.",
    repo: "shiftview",
    storeUrl:
      "https://chromewebstore.google.com/detail/shiftview/odinjclhjemjbckjnkhhfniicnkfdgig",
    Icon: GiPeriscope,
    iconHover: "group-hover:text-cyan-700 group-focus-within:text-cyan-700",
    hover: "hover:text-cyan-700 focus-visible:text-cyan-700",
  },
] as const;

const chromeTools = [
  {
    title: "WCAG Contrast Checker",
    description: "Highlights text with low contrast.",
    repo: "wcag-contrast-checker",
    analytics: "wcag",
    storeUrl:
      "https://chromewebstore.google.com/detail/wcag-contrast-checker/fgfjicgplmalpaclneggpdjjjdhoieip",
  },
  {
    title: "Overflow Finder",
    description:
      "Identify overflowing elements and inspect them directly in Chrome DevTools.",
    repo: "overflow-finder-extension",
    analytics: "overflow",
    storeUrl:
      "https://chromewebstore.google.com/detail/overflow-finder-css-overf/hfjhjkmlanjaafbfolgjoikgbgodkjgl",
  },
  {
    title: "Basic Color Picker",
    description:
      "Grab color codes or Tailwind classes from multiple points in a page.",
    repo: "basic-color-picker",
    analytics: "picker",
    storeUrl:
      "https://chromewebstore.google.com/detail/basic-color-picker/knjkbicpmfoiiiiomjbjnlpfcoedmegd",
  },
];

const earlier = [
  {
    title: "Flaurd",
    description:
      "A browser-based floor plan editor with support for STL exports.",
    repo: "floorplaner",
    analytics: "flaurd",
    action: "demo",
    Icon: GiMaze,
    iconHover: "group-hover:text-blue-700 group-focus-within:text-blue-700",
    url: "https://floor.gsme.dev/",
    label: "View demo",
    hover: "hover:text-blue-700 focus-visible:text-blue-700",
  },
  {
    title: "Photo portfolio",
    description:
      "A few of my favorite photos I've taken over the last few years.",
    repo: "PhotoPortfolio",
    analytics: "photo",
    action: "portfolio",
    Icon: GiMonaLisa,
    iconHover: "group-hover:text-green-700 group-focus-within:text-green-700",
    url: "https://photo.gsme.dev/",
    label: "View site",
    hover: "hover:text-green-700 focus-visible:text-green-700",
  },
  {
    title: "This site",
    description: "My digital résumé. I try to update it every now and then.",
    repo: "gsme.dev-v3",
    analytics: "site",
    action: "v1",
    Icon: GiDragonOrb,
    iconHover: "group-hover:text-yellow-700 group-focus-within:text-yellow-700",
    url: "https://v1.gsme.dev/",
    label: "View v1",
    hover: "hover:text-yellow-700 focus-visible:text-yellow-700",
  },
] as const;

type Project = {
  title: string;
  repo: string;
  analytics?: string;
  storeUrl?: string;
};

function repoLink({ title, repo, analytics = repo }: Project) {
  return {
    "data-gsme-link": `${analytics}/code`,
    href: `https://github.com/IsItGreg/${repo}`,
    target: "_blank",
    rel: "noreferrer",
    "aria-label": `View repo for ${title} on GitHub`,
  };
}

const card =
  "rounded-xl border border-black bg-stone-100 p-4 transition-transform hover:shadow-lg motion-safe:hover:scale-105";

function ProjectLinks({
  project,
  className,
}: {
  project: Project;
  className: string;
}) {
  const link = `whitespace-nowrap outline-offset-2 hover:underline focus-visible:underline ${className}`;
  const stretch = "after:absolute after:inset-0";

  return (
    <>
      {project.storeUrl && (
        <a
          href={project.storeUrl}
          data-gsme-link={`${project.analytics ?? project.repo}/chrome`}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${project.title} in the Chrome Web Store`}
          className={`${link} ${stretch}`}
        >
          View in store
        </a>
      )}
      <a
        {...repoLink(project)}
        className={`${link} ${project.storeUrl ? "relative" : stretch}`}
      >
        View repo
      </a>
    </>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-stone-100 px-5 py-20 sm:py-32 lg:px-20"
    >
      <div className="flex flex-col items-center gap-2">
        <h2
          id="projects-heading"
          className="text-balance text-center text-3xl font-bold sm:text-4xl"
        >
          Some stuff I've made
        </h2>
        <div className="h-1 w-40 rounded-sm bg-cyan-600 sm:w-56" />
      </div>

      <div className="mx-auto mt-10 max-w-3xl sm:mt-20">
        <ul className="grid gap-4 sm:grid-cols-3">
          {featured.map((project) => (
            <li
              key={project.repo}
              className={`${card} group relative grid grid-cols-[1fr_auto] gap-2 sm:flex sm:flex-col sm:gap-3`}
            >
              <div className="flex items-center gap-3 sm:flex-col sm:items-start md:flex-row md:items-center">
                <project.Icon
                  aria-hidden="true"
                  className={`size-10 shrink-0 ${project.iconHover}`}
                />
                <h3 className="text-lg font-medium">{project.title}</h3>
              </div>
              <p className="col-span-2 text-pretty">{project.description}</p>
              <div
                className={`flex text-sm sm:mt-auto sm:self-end ${
                  "storeUrl" in project
                    ? "col-span-2 flex-wrap justify-end gap-4 sm:max-md:-mx-1 sm:max-md:gap-x-2 md:text-base"
                    : "col-start-2 row-start-1 self-center sm:text-base"
                }`}
              >
                <ProjectLinks
                  project={project}
                  className={`-my-2 py-2 ${project.hover}`}
                />
              </div>
            </li>
          ))}
        </ul>

        <section
          aria-labelledby="chrome-tools"
          className={`${card} group/tools mt-4`}
        >
          <div className="flex items-center gap-3">
            <GiToolbox
              aria-hidden="true"
              className="size-10 shrink-0 group-focus-within/tools:text-orange-700 group-hover/tools:text-orange-700"
            />
            <h3 id="chrome-tools" className="text-lg font-medium">
              Chrome developer tools
            </h3>
          </div>
          <ul className="mt-2 divide-y divide-stone-300">
            {chromeTools.map((tool) => (
              <li
                key={tool.repo}
                className="relative grid items-center gap-x-3 pt-3 sm:grid-cols-[1fr_auto] sm:pb-2 sm:pt-0 md:grid-cols-[12rem_1fr_auto] md:py-0"
              >
                <span className="font-medium">{tool.title}</span>
                <span className="sm:col-span-2 md:col-span-1">
                  {tool.description}
                </span>
                <div className="flex justify-end gap-4 text-sm sm:col-start-2 sm:row-start-1 sm:text-base md:col-start-3">
                  <ProjectLinks
                    project={tool}
                    className="py-2.5 hover:text-orange-700 focus-visible:text-orange-700"
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="earlier-projects" className="mt-8">
          <h3
            id="earlier-projects"
            className="flex items-center gap-4 text-lg font-medium after:h-px after:flex-1 after:bg-stone-300"
          >
            Earlier projects
          </h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            {earlier.map((project) => (
              <li
                key={project.repo}
                className="group flex flex-col gap-2 sm:gap-3"
              >
                <div className="flex items-center gap-3">
                  <project.Icon
                    aria-hidden="true"
                    className={`size-10 shrink-0 ${project.iconHover}`}
                  />
                  <h4 className="text-lg font-medium">{project.title}</h4>
                </div>
                <p className="text-pretty">{project.description}</p>
                <div className="mt-auto flex flex-wrap justify-end gap-x-4 text-sm leading-6 md:text-base">
                  <a
                    href={project.url}
                    data-gsme-link={`${project.analytics}/${project.action}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.label} for ${project.title}`}
                    className={`${project.hover} py-2.5 outline-offset-2 hover:underline`}
                  >
                    {project.label}
                  </a>
                  <a
                    {...repoLink(project)}
                    className={`${project.hover} py-2.5 outline-offset-2 hover:underline`}
                  >
                    View repo
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
