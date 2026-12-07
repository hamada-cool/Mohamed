import { useState } from "react";
import { useLanguage } from "../i18n/useLanguage.js";

const certificateImage = "/Certificates/certificate.png";
const secondCertificateImage = "/Certificates/Certificate2.png";

export default function Certifications() {
  const { t, language } = useLanguage();
  const direction = language === "ar" ? "rtl" : "ltr";
  const [activeCertificate, setActiveCertificate] = useState(0);
  const certificates = [
    {
      title: "Google AI Professional Certificate",
      organization: "Google",
      date: "July 2026",
      verification:
        "https://coursera.org/share/76e4ca90a7f72cdcd9b5cf67a2bfcc05",
      image: certificateImage,
      alt: "Google AI Professional Certificate",
    },
    {
      title: "Google IT Automation with Python Professional Certificate",
      organization: "Google",
      date: "December 2026",
      verification:
        "https://www.coursera.org/account/accomplishments/specialization/MW9R5ARMN1TS",
      image: secondCertificateImage,
      alt: "Google IT Automation with Python Professional Certificate",
    },
  ];

  const showPrevious = () => {
    setActiveCertificate((current) =>
      current === 0 ? certificates.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveCertificate((current) =>
      current === certificates.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section
      id="certifications"
      className="bg-[#e8eff8] dark:bg-dark-panel"
      dir={direction}
    >
      <div className="page-wrap section-pad">
        <div className="mb-10 grid gap-6 border-b border-line pb-10 dark:border-white/10 md:grid-cols-[1fr_.7fr] md:items-end md:gap-12">
          <div>
            <p className="eyebrow">{t("certifications.eyebrow")}</p>
            <h2 className="section-title">{t("certifications.title")}</h2>
          </div>
          <p className="body-copy max-w-lg md:justify-self-end">
            {t("certifications.intro")}
          </p>
        </div>

        <div
          className="relative"
          role="region"
          aria-roledescription="carousel"
          aria-label={t("certifications.title")}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
          tabIndex="0"
        >
          <div className="min-w-0">
            <div className="overflow-hidden" dir="ltr">
              <div
                className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
                style={{
                  transform: `translateX(-${activeCertificate * 100}%)`,
                }}
                aria-live="polite"
              >
                {certificates.map((certificate) => (
                  <article
                    key={certificate.title}
                    dir={direction}
                    className="grid min-w-0 w-full shrink-0 gap-8 border border-line bg-white p-5 shadow-sm dark:border-white/10 dark:bg-dark-panel sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-center"
                  >
                    <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-start">
                      <div
                        className="grid size-14 place-items-center bg-blue-50 text-xl text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
                        aria-hidden="true"
                      >
                        <svg
                          className="size-8"
                          viewBox="0 0 48 48"
                          fill="none"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2.5"
                          focusable="false"
                        >
                          <circle cx="24" cy="19" r="12" />
                          <path d="m18 29-2 13 8-4 8 4-2-13M19.5 19l3 3 6-6" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="eyebrow">{t("certifications.badge")}</p>
                        <h3 className="mt-2 wrap-break-word font-display text-xl font-semibold leading-snug text-ink dark:text-white">
                          {certificate.title}
                        </h3>
                        <dl className="mt-5 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
                          <div>
                            <dt className="font-semibold text-ink dark:text-white">
                              {t("certifications.organization")}
                            </dt>
                            <dd className="mt-1 wrap-break-word text-muted dark:text-slate-300">
                              {certificate.organization}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-semibold text-ink dark:text-white">
                              {t("certifications.date")}
                            </dt>
                            <dd className="mt-1 wrap-break-word text-muted dark:text-slate-300">
                              {certificate.date}
                            </dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="font-semibold text-ink dark:text-white">
                              {t("certifications.verification")}
                            </dt>
                            <dd className="mt-1 break-all text-muted dark:text-slate-300">
                              {certificate.verification ? (
                                <a
                                  href={certificate.verification}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="break-all text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                                >
                                  {t("certifications.view")}
                                </a>
                              ) : (
                                <span>{t("certifications.view")}</span>
                              )}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="aspect-731/563 overflow-hidden border border-cyan-400/50 dark:border-cyan-300/35">
                      <img
                        src={certificate.image}
                        alt={certificate.alt}
                        className="block size-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-[44px_44px] justify-center gap-x-16"
            aria-label="Certificate navigation"
          >
            <button
              type="button"
              onClick={showPrevious}
              className="grid size-11 place-items-center border border-white/70 bg-white/95 text-ink shadow-lg backdrop-blur-sm transition hover:border-blue-500 hover:bg-white hover:text-blue-600 focus-visible:outline-none dark:border-white/20 dark:bg-dark-panel/95 dark:text-white dark:hover:border-cyan-300 dark:hover:text-cyan-300"
              aria-label="Previous certificate"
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
              aria-label="Next certificate"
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
            aria-label="Certificate position"
          >
            {certificates.map((certificate, index) => (
              <button
                key={certificate.title}
                type="button"
                onClick={() => setActiveCertificate(index)}
                className={`size-2.5 rounded-full transition ${index === activeCertificate ? "bg-blue-600 dark:bg-cyan-300" : "bg-slate-300 hover:bg-slate-400 dark:bg-slate-600 dark:hover:bg-slate-500"}`}
                aria-label={`Show certificate ${index + 1}`}
                aria-current={index === activeCertificate ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
