import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/useLanguage.js";

const projectImages = [
  "/projects/projectstarter-preview.jpeg",
  "/projects/second-project-preview.jpeg",
];

export default function Projects() {
  const { t, language } = useLanguage();
  const direction = language === "ar" ? "rtl" : "ltr";
  const features = t("projects.features");
  const [activeProject, setActiveProject] = useState(0);
  const [availableImages, setAvailableImages] = useState({});

  const projects = [
    {
      title: "ProjectStarter CLI",
      category: t("projects.category"),
      description: t("projects.description"),
      role: t("projects.creator"),
      built: "Python · CLI · pytest",
      features,
      image: projectImages[0],
      previewLabel: t("projects.previewLabel"),
      imageMissing: t("projects.imageMissing"),
      github: "https://github.com/hamada-cool/projectstarter",
      package: "https://pypi.org/project/projectstarter-cli/",
      type: "starter",
    },
    {
      title: t("projects.second.title"),
      category: t("projects.second.category"),
      description: t("projects.second.description"),
      role: t("projects.second.role"),
      built: "Python · CLI · Tree-sitter · pytest",
      features: t("projects.second.features"),
      image: projectImages[1],
      previewLabel: t("projects.second.previewLabel"),
      imageMissing: t("projects.second.imageMissing"),
      github: "https://github.com/hamada-cool/ProjectAnalyser",
      package: "https://pypi.org/project/projectanalyser/",
      type: "analyser",
    },
  ];

  useEffect(() => {
    let isCurrent = true;

    Promise.all(
      projectImages.map((image) =>
        fetch(image, { method: "HEAD" })
          .then((response) => {
            const contentType = response.headers.get("content-type") || "";
            return [image, response.ok && contentType.startsWith("image/")];
          })
          .catch(() => [image, false]),
      ),
    ).then((results) => {
      if (isCurrent) setAvailableImages(Object.fromEntries(results));
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  const showPrevious = () => {
    setActiveProject((current) =>
      current === 0 ? projects.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveProject((current) =>
      current === projects.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section id="projects" className="page-wrap section-pad" dir={direction}>
      <div className="mb-10 grid gap-6 border-b border-line pb-10 dark:border-white/10 md:grid-cols-[1fr_.65fr] md:items-end md:gap-12">
        <div>
          <p className="eyebrow">{t("projects.eyebrow")}</p>
          <h2 className="section-title">{t("projects.title")}</h2>
        </div>
        <p className="body-copy max-w-lg md:justify-self-end">
          {t("projects.intro")}
        </p>
      </div>

      <div
        className="relative"
        role="region"
        aria-roledescription="carousel"
        aria-label={t("projects.title")}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") showPrevious();
          if (event.key === "ArrowRight") showNext();
        }}
        tabIndex="0"
      >
        <div className="overflow-hidden" dir="ltr">
          <div
            className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeProject * 100}%)` }}
            aria-live="polite"
          >
            {projects.map((project) => (
              <article
                key={project.title}
                dir={direction}
                className="grid min-w-0 w-full shrink-0 overflow-hidden border border-line bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-950/10 dark:border-white/10 dark:bg-dark-panel dark:hover:shadow-black/30 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]"
              >
                <div className="flex min-w-0 flex-col items-start p-6 sm:p-9 lg:p-10">
                  <p className="eyebrow">{project.category}</p>

                  <h3 className="mt-4 font-display text-3xl font-semibold text-ink dark:text-white sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="body-copy mt-5">{project.description}</p>

                  <dl className="mt-7 grid w-full gap-4 border-y border-line py-5 text-sm dark:border-white/10 sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-ink dark:text-white">
                        {t("projects.role")}
                      </dt>
                      <dd className="mt-1 text-muted dark:text-slate-300">
                        {project.role}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-ink dark:text-white">
                        {t("projects.built")}
                      </dt>
                      <dd className="mt-1 text-muted dark:text-slate-300">
                        {project.built}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 w-full">
                    <h4 className="font-display text-base font-semibold text-ink dark:text-white">
                      {t("projects.what")}
                    </h4>

                    <ul className="mt-3 grid gap-x-5 gap-y-2 text-sm leading-6 text-muted dark:text-slate-300 sm:grid-cols-2">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 w-full border-t border-line pt-5 dark:border-white/10">
                    <h4 className="font-display text-base font-semibold text-ink dark:text-white">
                      {t("projects.install")}
                    </h4>

                    <pre
                      dir="ltr"
                      className="mt-3 overflow-x-auto bg-[#0b1f3a] p-4 text-left font-mono text-xs leading-6 text-white sm:text-sm"
                    >
                      <code>
                        {project.type === "analyser"
                          ? "pip install projectanalyser\nprojectanalyser scan"
                          : "pip install projectstarter-cli\nprojectstarter create fastapi my_api"}
                      </code>
                    </pre>
                  </div>

                  {(project.github || project.package) && (
                    <div className="mt-auto flex w-full flex-wrap gap-3 pt-7">
                      {project.github && (
                        <a
                          className="inline-flex min-h-11 items-center gap-2 bg-forest px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-coral focus-visible:outline-coral"
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("projects.github")}
                          <i
                            className="fa-brands fa-github"
                            aria-hidden="true"
                          ></i>
                        </a>
                      )}

                      {project.package && (
                        <a
                          className="inline-flex min-h-11 items-center gap-2 border border-line px-5 py-3 text-sm font-bold text-ink transition-colors hover:border-forest hover:text-forest focus-visible:outline-forest dark:border-white/20 dark:text-white dark:hover:border-lime dark:hover:text-lime dark:focus-visible:outline-lime"
                          href={project.package}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("projects.package")}
                          <i
                            className="fa-solid fa-arrow-up-right-from-square text-xs"
                            aria-hidden="true"
                          ></i>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex min-w-0 flex-col gap-5 p-6 pt-0 sm:p-9 sm:pt-0 lg:p-8 lg:ps-0">
                  <div className="relative aspect-video overflow-hidden border border-cyan-400/35 bg-[#0b1f3a]/60 dark:border-cyan-300/25">
                    {availableImages[project.image] ? (
                      <img
                        src={project.image}
                        alt={project.previewLabel}
                        className="size-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <p className="absolute inset-0 grid place-items-center px-5 text-center text-sm text-blue-200/75">
                        {project.imageMissing}
                      </p>
                    )}
                  </div>

                  <div
                    dir="ltr"
                    className="min-w-0 bg-[#0b1f3a] p-5 text-left text-white sm:p-6"
                    aria-label={project.previewLabel}
                  >
                    <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-4">
                      <span className="font-display text-sm font-semibold">
                        {project.type === "analyser"
                          ? "projectanalyser"
                          : "projectstarter"}
                      </span>

                      <span className="text-xs text-cyan-300">
                        {t("projects.commandExample")}
                      </span>
                    </div>

                    {project.type === "analyser" ? (
                      <pre className="overflow-x-auto py-5 font-mono text-xs leading-7 sm:text-sm">
                        <code>
                          <span className="text-cyan-300">
                            $ projectanalyser scan
                          </span>
                          {"\n"}
                          {t("projects.second.scanStarted")}
                          {"\n"}
                          {t("projects.second.languages")}
                          {"\n"}
                          {t("projects.second.securityComplete")}
                          {"\n"}
                          {t("projects.second.qualityComplete")}
                          {"\n\n"}
                          <span className="text-green-400">
                            {t("projects.second.scanComplete")}
                          </span>
                        </code>
                      </pre>
                    ) : (
                      <pre className="overflow-x-auto py-5 font-mono text-xs leading-7 sm:text-sm">
                        <code>
                          <span className="text-cyan-300">
                            $ projectstarter list
                          </span>
                          {"\n"}
                          {t("projects.available")}
                          {"\n"}
                          {"  "}python django flask fastapi
                          {"\n\n"}
                          <span className="text-cyan-300">
                            $ projectstarter create fastapi my_api
                          </span>
                          {"\n"}
                          {t("projects.creating")}
                          {"\n"}
                          {t("projects.generating")}
                        </code>
                      </pre>
                    )}

                    <p className="border-t border-white/20 pt-4 text-xs text-white/70">
                      {project.type === "analyser"
                        ? t("projects.second.workflow")
                        : t("projects.workflow")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          className="mt-6 grid grid-cols-[44px_44px] justify-center gap-x-16"
          aria-label={t("projects.navigation")}
        >
          <button
            type="button"
            onClick={showPrevious}
            className="grid size-11 place-items-center border border-white/70 bg-white/95 text-ink shadow-lg backdrop-blur-sm transition hover:border-blue-500 hover:bg-white hover:text-blue-600 focus-visible:outline-none dark:border-white/20 dark:bg-dark-panel/95 dark:text-white dark:hover:border-cyan-300 dark:hover:text-cyan-300"
            aria-label={t("projects.previous")}
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={showNext}
            className="grid size-11 place-items-center border border-white/70 bg-white/95 text-ink shadow-lg backdrop-blur-sm transition hover:border-blue-500 hover:bg-white hover:text-blue-600 focus-visible:outline-none dark:border-white/20 dark:bg-dark-panel/95 dark:text-white dark:hover:border-cyan-300 dark:hover:text-cyan-300"
            aria-label={t("projects.next")}
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        <div
          className="mt-4 flex justify-center gap-2"
          aria-label={t("projects.position")}
        >
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setActiveProject(index)}
              className={`size-2.5 rounded-full transition ${
                index === activeProject
                  ? "bg-blue-600 dark:bg-cyan-300"
                  : "bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500"
              }`}
              aria-label={`${t("projects.show")} ${index + 1}`}
              aria-current={index === activeProject ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
