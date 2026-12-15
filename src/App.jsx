import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { quotePricing } from "./quotePricing.js";

gsap.registerPlugin(ScrollTrigger);

const whatsappUrl =
  "https://wa.me/2349128370920?text=Hello%20Damasa%20Academy!%20I%27d%20like%20to%20book%20a%20free%20trial%20lesson.";
const publicSiteUrl = "https://damasa.netlify.app/";
const socialChannels = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/damasaacademy",
    icon: "facebook",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@damasaacademy",
    icon: "youtube",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/damasaacademy/",
    icon: "instagram",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@damasaacademy",
    icon: "tiktok",
  },
  {
    name: "X",
    href: "https://x.com/damasaacademy",
    icon: "x",
  },
];

const courses = [
  {
    number: "01",
    title: "Quran reading",
    detail: "Start at the beginning or build on what you know.",
    icon: "book",
  },
  {
    number: "02",
    title: "Tajweed rules",
    detail: "Learn to recite with clarity, care and confidence.",
    icon: "sound",
  },
  {
    number: "03",
    title: "Hifz",
    detail: "Memorise at a steady pace with supportive guidance.",
    icon: "spark",
  },
  {
    number: "04",
    title: "Arabic letters & basics",
    detail: "Build a strong foundation, one lesson at a time.",
    icon: "letters",
  },
];

const reasons = [
  ["Certified teachers", "Learn with Huffaz and Tajweed experts."],
  ["Personal attention", "One-to-one lessons and small groups."],
  ["A schedule that fits", "Morning, evening and weekend classes."],
  ["A safe, supportive space", "Encouragement for every learner at every stage."],
];

const studentPhotos = Array.from({ length: 9 }, (_, index) => ({
  src: `/images/learner-${String(index + 1).padStart(2, "0")}.jpeg`,
  alt: `Learner ${index + 1} studying Quran online from home`,
}));

const teamMembers = [
  {
    name: "Abdulmudallib Salihu",
    role: "Chief Executive Officer",
    initials: "AS",
    photo: null,
    bio: "Leads Damasa Academy’s vision and its commitment to a welcoming Quran learning experience.",
  },
  {
    name: "Umar Farouk Yunusa",
    role: "IT Manager",
    initials: "UY",
    photo: null,
    bio: "Supports the technology that helps learners and teachers connect through online classes.",
  },
];

function Icon({ name, className = "" }) {
  const shared = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "book") {
    return (
      <svg {...shared}>
        <path d="M12 7v14m0-14C9.5 4.8 6.5 4 3 4v14c3.5 0 6.5.8 9 3m0-14c2.5-2.2 5.5-3 9-3v14c-3.5 0-6.5.8-9 3" />
      </svg>
    );
  }
  if (name === "sound") {
    return (
      <svg {...shared}>
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13" />
      </svg>
    );
  }
  if (name === "spark") {
    return (
      <svg {...shared}>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
        <path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </svg>
    );
  }
  if (name === "letters") {
    return (
      <svg {...shared}>
        <path d="M4 19 9 5l5 14M6 14h6m2-4c1.1-1 2.2-1.5 3.5-1.5A2.5 2.5 0 0 1 20 11v8h-2v-1.5c-.6 1-1.6 1.5-3 1.5a2.5 2.5 0 0 1 0-5h3" />
      </svg>
    );
  }
  if (name === "check") {
    return (
      <svg {...shared}>
        <path d="m5 12 4 4L19 6" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <path d="M13.4 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.4Z" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg {...shared}>
        <rect x="3" y="5.5" width="18" height="13" rx="4" />
        <path d="m10 9 5 3.1-5 3.1V9Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg {...shared}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg {...shared}>
        <path d="M14 4v10.2a3.5 3.5 0 1 1-3-3.45" />
        <path d="M14 4c.5 2.3 2 3.8 4.5 4.2" />
      </svg>
    );
  }
  if (name === "x") {
    return (
      <svg {...shared} fill="currentColor" stroke="none">
        <path d="M18.9 2h3.3L15 10.7 23.5 22h-6.7l-5.3-7L5.4 22H2.1l7.7-8.8L1.7 2h6.9l4.8 6.4L18.9 2Zm-1.2 18h1.8L7.6 3.9H5.7L17.7 20Z" />
      </svg>
    );
  }
  return (
    <svg {...shared}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function TeamPortrait({ member }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (member.photo && !imageFailed) {
    return (
      <img
        className="team-avatar"
        src={member.photo}
        alt={member.name}
        width="480"
        height="480"
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <div className="team-avatar team-avatar-placeholder" aria-hidden="true">
      <span>{member.initials}</span>
    </div>
  );
}

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: quotePricing.currency,
    maximumFractionDigits: 2,
  }).format(amount);

function findDiscount(tiers, value, thresholdKey) {
  return tiers
    .filter((tier) => value >= tier[thresholdKey])
    .sort((a, b) => b.percent - a.percent)[0] ?? null;
}

function isWithinOfferDates(offer) {
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  return today >= offer.startsOn && today <= offer.endsOn;
}

function formatOfferEndDate(dateString) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(`${dateString}T00:00:00`));
}

function QuotePage() {
  const holidayLink = new URLSearchParams(window.location.search).get("offer") === "holiday";
  const [programmeHours, setProgrammeHours] = useState({
    "quran-reading": quotePricing.defaultMonthlyHoursPerProgramme,
  });
  const [selectedDays, setSelectedDays] = useState([]);
  const [studentCount, setStudentCount] = useState(1);
  const [isNewStudent, setIsNewStudent] = useState(holidayLink);
  const [monthlyBudget, setMonthlyBudget] = useState("");

  useEffect(() => {
    document.title = "Get an Estimated Quote | Damasa Academy";
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (description) {
      description.content =
        "Build a learning plan and get an estimated monthly tuition quote from Damasa Academy.";
    }
    if (canonical) canonical.href = `${publicSiteUrl}quote`;
  }, []);

  const selectedProgrammes = quotePricing.programmes.filter(
    (programme) => programmeHours[programme.id] > 0,
  );
  const hoursPerStudent = selectedProgrammes.reduce(
    (total, programme) => total + programmeHours[programme.id],
    0,
  );
  const tuitionPerStudent = selectedProgrammes.reduce(
    (total, programme) =>
      total + programmeHours[programme.id] * programme.ratePerHour,
    0,
  );
  const standardHourDiscount = findDiscount(
    quotePricing.monthlyHourDiscounts,
    hoursPerStudent,
    "minimumHoursPerStudent",
  );
  const groupDiscount = findDiscount(
    quotePricing.groupDiscounts,
    studentCount,
    "minimumStudents",
  );
  const selectedDiscount =
    [standardHourDiscount, groupDiscount]
      .filter(Boolean)
      .sort((a, b) => b.percent - a.percent)[0] ?? null;
  const grossMonthlyTuition = tuitionPerStudent * studentCount;
  const discountAmount = selectedDiscount
    ? grossMonthlyTuition * (selectedDiscount.percent / 100)
    : 0;
  const estimatedMonthlyTuition = grossMonthlyTuition - discountAmount;
  const registrationWaived =
    studentCount >= quotePricing.registrationFeeWaivedFromStudents;
  const registrationTotal = registrationWaived
    ? 0
    : quotePricing.registrationFeePerStudent * studentCount;
  const estimatedFirstMonthTotal =
    estimatedMonthlyTuition + registrationTotal;
  const offerIsActive = isWithinOfferDates(quotePricing.holidayOffer);
  const holidayOfferApplies =
    offerIsActive &&
    isNewStudent &&
    quotePricing.holidayOffer.newStudentsOnly;
  const canSendEstimate = selectedProgrammes.length > 0 && hoursPerStudent > 0;

  const toggleProgramme = (programmeId) => {
    setProgrammeHours((current) => {
      if (current[programmeId]) {
        const next = { ...current };
        delete next[programmeId];
        return next;
      }

      return {
        ...current,
        [programmeId]: quotePricing.defaultMonthlyHoursPerProgramme,
      };
    });
  };

  const toggleDay = (day) => {
    setSelectedDays((current) =>
      current.includes(day)
        ? current.filter((selectedDay) => selectedDay !== day)
        : [...current, day],
    );
  };

  const quoteMessage = [
    "Hello Damasa Academy! I used the online quote estimator.",
    `Programmes: ${selectedProgrammes.map((programme) => programme.name).join(", ")}`,
    `Hours per student per month: ${selectedProgrammes
      .map(
        (programme) =>
          `${programme.name} ${programmeHours[programme.id]}h`,
      )
      .join(", ")}`,
    `Number of students: ${studentCount}`,
    `Preferred days: ${selectedDays.length ? selectedDays.join(", ") : "Flexible"}`,
    `Estimated monthly tuition: ${formatCurrency(estimatedMonthlyTuition)}`,
    `Registration fee: ${
      registrationWaived
        ? "Waived for this group"
        : formatCurrency(registrationTotal)
    }`,
    `Estimated first-month total: ${formatCurrency(estimatedFirstMonthTotal)}`,
    monthlyBudget ? `Target monthly budget: ${formatCurrency(Number(monthlyBudget))}` : "",
    holidayOfferApplies
      ? "Please also confirm whether I qualify for the seasonal holiday offer."
      : "",
    "Please confirm the final quote, schedule, and any discounts with a facilitator.",
  ]
    .filter(Boolean)
    .join("\n");
  const sendEstimateUrl = `https://wa.me/2349128370920?text=${encodeURIComponent(quoteMessage)}`;

  return (
    <main className="quote-page">
      <a className="skip-link" href="#quote-form">Skip to quote form</a>
      <header className="quote-header mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-3" aria-label="Damasa Academy home">
          <span className="brand-mark" aria-hidden="true">
            <Icon name="book" className="h-6 w-6" />
          </span>
          <span className="brand-name">
            <strong><span className="brand-initial">D</span>amasa</strong>
            <span>ACADEMY</span>
          </span>
        </a>
        <a className="quote-back-link" href="/">Back to homepage</a>
      </header>

      <section className="quote-intro mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 lg:px-12">
        <span className="eyebrow">A learning plan made for you</span>
        <h1>Build your plan.<br /><span className="heading-accent">See your estimate.</span></h1>
        <p>Choose your programmes, monthly hours and preferred days. Your estimate updates as you go.</p>
        <div className="quote-steps" aria-label="Quote steps">
          <span><b>01</b> Choose programmes</span>
          <span><b>02</b> Set your schedule</span>
          <span><b>03</b> Review estimate</span>
        </div>
      </section>

      <div className="quote-layout mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
        <form
          id="quote-form"
          className="quote-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <section className="quote-step-card">
            <div className="quote-section-heading">
              <span className="quote-step-number">01</span>
              <div>
                <h2>What would you like to learn?</h2>
                <p>Select programmes and set each one’s monthly hours. Those hours apply to every student in this quote.</p>
              </div>
            </div>
            <div className="quote-programme-list">
              {quotePricing.programmes.map((programme) => {
                const isSelected = programmeHours[programme.id] > 0;
                return (
                  <article
                    className={`quote-programme${isSelected ? " is-selected" : ""}`}
                    key={programme.id}
                  >
                    <label className="quote-programme-choice">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleProgramme(programme.id)}
                      />
                      <span className="quote-checkmark" aria-hidden="true"><Icon name="check" className="h-4 w-4" /></span>
                      <span className="quote-programme-copy">
                        <strong>{programme.name}</strong>
                        <small>{programme.description}</small>
                      </span>
                    </label>
                    <span className="quote-rate">{formatCurrency(programme.ratePerHour)}<small> / lesson hour</small></span>
                    {isSelected && (
                      <label className="quote-hours-field">
                        <span>Hours per month, per student</span>
                        <input
                          type="number"
                          min="1"
                          max={quotePricing.maxMonthlyHoursPerProgramme}
                          step="1"
                          value={programmeHours[programme.id]}
                          aria-label={`${programme.name} lesson hours per month per student`}
                          onChange={(event) => {
                            const value = Number(event.target.value);
                            if (
                              Number.isInteger(value) &&
                              value >= 1 &&
                              value <= quotePricing.maxMonthlyHoursPerProgramme
                            ) {
                              setProgrammeHours((current) => ({
                                ...current,
                                [programme.id]: value,
                              }));
                            }
                          }}
                        />
                      </label>
                    )}
                  </article>
                );
              })}
            </div>
            <p className="quote-helper">
              Monthly tuition is estimated from the selected hours for each programme.
            </p>
          </section>

          <section className="quote-step-card">
            <div className="quote-section-heading">
              <span className="quote-step-number">02</span>
              <div>
                <h2>Choose your preferred days</h2>
                <p>These are scheduling preferences. A facilitator will confirm availability.</p>
              </div>
            </div>
            <div className="quote-day-picker" role="group" aria-label="Preferred lesson days">
              {weekdays.map((day) => (
                <button
                  className={`quote-day${selectedDays.includes(day) ? " is-selected" : ""}`}
                  key={day}
                  type="button"
                  aria-label={day}
                  aria-pressed={selectedDays.includes(day)}
                  onClick={() => toggleDay(day)}
                >
                  {day.slice(0, 3)}
                </button>
              ))}
            </div>
            <label className="quote-input-label" htmlFor="student-count">
              How many students are enrolling together?
            </label>
            <select
              id="student-count"
              className="quote-select"
              value={studentCount}
              onChange={(event) => setStudentCount(Number(event.target.value))}
            >
              {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? "student" : "students"}
                </option>
              ))}
            </select>
            <label className="quote-new-student">
              <input
                type="checkbox"
                checked={isNewStudent}
                onChange={(event) => setIsNewStudent(event.target.checked)}
              />
              <span>These are new students to Damasa Academy</span>
            </label>
            <label className="quote-input-label" htmlFor="monthly-budget">
              Target monthly budget per student <small>(optional)</small>
            </label>
            <div className="quote-budget-input">
              <span aria-hidden="true">$</span>
              <input
                id="monthly-budget"
                type="number"
                min="0"
                step="1"
                placeholder="Your comfortable budget"
                value={monthlyBudget}
                onChange={(event) => setMonthlyBudget(event.target.value)}
              />
            </div>
          </section>
        </form>

        <aside className="quote-summary" aria-live="polite">
          <div className="quote-summary-card">
            <span className="quote-summary-label">Your estimate</span>
            {canSendEstimate ? (
              <>
                <h2 className="quote-estimate-value" key={`${estimatedFirstMonthTotal}-${studentCount}`}>
                  {formatCurrency(estimatedFirstMonthTotal)}
                </h2>
                <p className="quote-summary-caption">estimated first-month total</p>
                <div className="quote-breakdown">
                  <div><span>Tuition before discount</span><strong>{formatCurrency(grossMonthlyTuition)}</strong></div>
                  {selectedDiscount && (
                    <div className="quote-discount-line">
                      <span>{selectedDiscount.percent}% estimate discount · {selectedDiscount.label}</span>
                      <strong>−{formatCurrency(discountAmount)}</strong>
                    </div>
                  )}
                  <div><span>After standard discount</span><strong>{formatCurrency(estimatedMonthlyTuition)} / month</strong></div>
                  <div>
                    <span>Registration fee{registrationWaived ? " · waived for 3+" : ` · ${studentCount} ${studentCount === 1 ? "student" : "students"}`}</span>
                    <strong>{registrationWaived ? "Waived" : formatCurrency(registrationTotal)}</strong>
                  </div>
                </div>
                <p className="quote-monthly-total">
                  Estimated ongoing monthly tuition: <strong>{formatCurrency(estimatedMonthlyTuition)}</strong>
                </p>
              </>
            ) : (
              <div className="quote-empty-state">
                <span aria-hidden="true">✦</span>
                <h2>Your estimate starts here</h2>
                <p>Select at least one programme to see a tailored estimate.</p>
              </div>
            )}

            {offerIsActive && (
              <div className={`quote-holiday-note${holidayOfferApplies ? " is-eligible" : ""}`}>
                <strong>{holidayOfferApplies ? "Holiday offer may apply" : "Holiday offer available for new students"}</strong>
                <p>
                  {quotePricing.holidayOffer.percent}% off tuition for up to {quotePricing.holidayOffer.maximumDiscountedHoursPerStudent} lesson hours per student, through {formatOfferEndDate(quotePricing.holidayOffer.endsOn)}.
                  This is not included above; a facilitator will confirm eligibility.
                </p>
              </div>
            )}

            <p className="quote-disclaimer">
              This is a planning estimate based on starter rates and one applicable standard discount.
              Final tuition, schedule and any additional discounts are confirmed with a facilitator.
            </p>
            {canSendEstimate && (
              <a
                className="button quote-submit-button"
                href={sendEstimateUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Review with a facilitator on WhatsApp <Icon name="arrow" className="h-4 w-4" />
              </a>
            )}
          </div>
          <p className="quote-privacy-note">
            No booking is made yet. Share your estimate with us to discuss the right plan.
          </p>
        </aside>
      </div>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  return path === "/quote" ? <QuotePage /> : <HomePage />;
}

function HomePage() {
  const pageRef = useRef(null);
  const [activeStudent, setActiveStudent] = useState(
    () => Math.floor(Math.random() * studentPhotos.length),
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const siteUrl = publicSiteUrl;
    const canonical = document.querySelector('link[rel="canonical"]');
    const openGraphUrl = document.querySelector('meta[property="og:url"]');
    const openGraphImage = document.querySelector('meta[property="og:image"]');
    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    const twitterImage = document.querySelector('meta[name="twitter:image"]');

    if (canonical) canonical.href = siteUrl;
    if (openGraphUrl) openGraphUrl.content = siteUrl;
    if (twitterUrl) twitterUrl.content = siteUrl;
    if (openGraphImage) {
      openGraphImage.content = `${siteUrl}images/damasa-group-learning.jpeg`;
    }
    if (twitterImage) {
      twitterImage.content = `${siteUrl}images/damasa-group-learning.jpeg`;
    }

    const structuredData = document.createElement("script");
    structuredData.type = "application/ld+json";
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": `${siteUrl}#website`,
          url: siteUrl,
          name: "Damasa Academy",
          description:
            "Online Quran, Tajweed, Hifz and Arabic lessons for kids and adults.",
          inLanguage: "en",
        },
        {
          "@type": "EducationalOrganization",
          "@id": `${siteUrl}#organization`,
          name: "Damasa Academy",
          url: siteUrl,
          description:
            "Online Quran, Tajweed, Hifz and Arabic learning for kids aged 5+ and adults, with flexible classes and a free trial lesson.",
          image: `${siteUrl}images/damasa-group-learning.jpeg`,
          logo: `${siteUrl}favicon.svg`,
          sameAs: socialChannels.map((channel) => channel.href),
          areaServed: "Worldwide",
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "admissions",
            url: whatsappUrl,
          },
        },
        {
          "@type": "WebPage",
          "@id": `${siteUrl}#webpage`,
          url: siteUrl,
          name: "Damasa Academy | Online Quran & Tajweed Classes",
          isPartOf: { "@id": `${siteUrl}#website` },
          about: { "@id": `${siteUrl}#organization` },
          inLanguage: "en",
        },
      ],
    });
    document.head.appendChild(structuredData);

    return () => structuredData.remove();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".nav-reveal", { y: -18, opacity: 0, duration: 0.75 })
        .from(
          ".hero-copy > *",
          { y: 28, opacity: 0, duration: 0.78, stagger: 0.12 },
          "-=0.38",
        )
        .from(
          ".hero-art",
          { x: 34, opacity: 0, scale: 0.97, duration: 1 },
          "-=0.75",
        )
        .from(
          ".hero-note",
          { y: 14, opacity: 0, duration: 0.65 },
          "-=0.55",
        );

      gsap.utils.toArray(".section-reveal").forEach((section) => {
        gsap.from(section, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.to(".orbit-dot", {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 24,
        repeat: -1,
        ease: "none",
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeout = window.setTimeout(() => {
      setActiveStudent((current) => {
        const next = Math.floor(Math.random() * (studentPhotos.length - 1));
        return next >= current ? next + 1 : next;
      });
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [activeStudent]);

  const showAdjacentStudent = (direction) => {
    setActiveStudent((current) =>
      (current + direction + studentPhotos.length) % studentPhotos.length,
    );
  };

  return (
    <main ref={pageRef}>
      <a className="skip-link" href="#home">Skip to content</a>
      <header className="site-header nav-reveal mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <a href="#home" className="flex items-center gap-3" aria-label="Damasa Academy home">
          <span className="brand-mark" aria-hidden="true">
            <Icon name="book" className="h-6 w-6" />
          </span>
          <span className="brand-name">
            <strong><span className="brand-initial">D</span>amasa</strong>
            <span>ACADEMY</span>
          </span>
        </a>
        <nav
          id="primary-navigation"
          className={`main-navigation${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a className="nav-link" href="#courses" onClick={() => setMenuOpen(false)}>Our courses</a>
          <a className="nav-link" href="#about" onClick={() => setMenuOpen(false)}>Why Damasa</a>
          <a className="nav-link" href="#team" onClick={() => setMenuOpen(false)}>Our team</a>
          <a className="nav-link" href="#online-learning" onClick={() => setMenuOpen(false)}>Online learning</a>
          <a className="nav-link" href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
        </nav>
        <a className="button button-small" href="/quote">
          Get an estimated quote <Icon name="arrow" className="h-4 w-4" />
        </a>
        <a className="mobile-book" href="/quote" aria-label="Get an estimated quote">
          <Icon name="arrow" className="h-5 w-5" />
        </a>
        <button
          className={`mobile-menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </header>

      <section id="home" className="hero-section mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-8 lg:px-12">
        <div className="hero-copy relative z-10">
          <h1>Grow your love<br className="hidden sm:block" /> for the <span className="heading-accent">Quran.</span></h1>
          <p className="hero-description">
            Online Quran and Tajweed classes with expert teachers and a learning
            pace that feels right — for little learners and grown-ups, too.
          </p>
          <div className="hero-actions">
            <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">
              Try a free lesson <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a className="text-link" href="#courses">Explore our courses <span aria-hidden="true">↓</span></a>
            <a className="text-link" href="/quote">Get an estimated quote <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-trust">
            <span className="trust-icon"><Icon name="check" className="h-4 w-4" /></span>
            <p><strong>For kids aged 5+ & adults</strong><span>Online, flexible and made for you</span></p>
          </div>
        </div>

        <div className="hero-art-wrap">
          <div className="orbit-dot" aria-hidden="true"><span>۞</span></div>
          <div className="hero-art">
            <div className="hero-image-frame">
              <img
                src="/images/damasa-group-learning.jpeg"
                alt="Damasa Academy teacher and students learning Quran together"
                width="768"
                height="768"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="photo-caption">
              <span className="caption-icon"><Icon name="book" className="h-5 w-5" /></span>
              <span><strong>Learn with confidence</strong><small>One meaningful lesson at a time</small></span>
            </div>
          </div>
          <div className="hero-note"><span className="note-star">✳</span><span>Limited slots<br /><strong>available now</strong></span></div>
        </div>
      </section>

      <section className="trial-strip section-reveal mx-auto max-w-7xl px-5 sm:px-8 lg:px-12" aria-label="Free trial lesson">
        <div className="trial-card">
          <div>
            <span className="overline">Your first step is on us</span>
            <h2>Try a lesson. Feel the difference.</h2>
            <p>No payment. No commitment. Just a warm welcome and a chance to learn.</p>
          </div>
          <a href={whatsappUrl} className="button button-light" target="_blank" rel="noreferrer">
            Book your free trial <Icon name="arrow" className="h-4 w-4" />
          </a>
          <span className="trial-decoration" aria-hidden="true">بِسْمِ اللَّهِ</span>
        </div>
      </section>

      <section id="courses" className="content-section mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div className="section-heading section-reveal">
          <span className="eyebrow">A path for every learner</span>
          <h2>Lessons that meet you <span className="heading-accent">where you are.</span></h2>
          <p>Whether you are opening the Quran for the first time or ready to deepen your practice, there is a place for you here.</p>
        </div>
        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-card section-reveal" key={course.number}>
              <div className="course-topline"><span>{course.number}</span><Icon name={course.icon} className="h-6 w-6" /></div>
              <h3>{course.title}</h3>
              <p>{course.detail}</p>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`Ask about ${course.title}`} className="course-link">
                Ask us about this <Icon name="arrow" className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="why-section">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[0.86fr_1.14fr] lg:gap-24 lg:px-12">
          <div className="why-intro section-reveal">
            <span className="eyebrow">A little more than a lesson</span>
            <h2>Rooted in care.<br /><span className="heading-accent">Made for real life.</span></h2>
            <p>Good learning happens when you feel seen, supported and free to go at your own pace. That is the kind of space we strive to create.</p>
            <a className="text-link" href="#team">Meet your learning team <span aria-hidden="true">→</span></a>
          </div>
          <div className="reasons-list">
            {reasons.map(([title, detail], index) => (
              <article className="reason-row section-reveal" key={title}>
                <span className="reason-number">0{index + 1}</span>
                <span className="reason-check"><Icon name="check" className="h-4 w-4" /></span>
                <div><h3>{title}</h3><p>{detail}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="team-section">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-12">
          <div className="section-heading team-heading section-reveal">
            <span className="eyebrow">Tutors &amp; academy team</span>
            <h2>The people behind <span className="heading-accent">Damasa.</span></h2>
            <p>Meet the team supporting our learners, with more instructor introductions coming soon.</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <article className="team-card section-reveal" key={member.name}>
                <TeamPortrait member={member} />
                <span className="team-role">{member.role}</span>
                <h3>{member.name}</h3>
                <p>{member.bio}</p>
              </article>
            ))}
            <aside className="team-coming-soon section-reveal">
              <span className="team-coming-icon" aria-hidden="true">
                <Icon name="spark" className="h-6 w-6" />
              </span>
              <span className="team-role">Growing our teaching team</span>
              <h3>More instructors joining soon</h3>
              <p>We’ll add each instructor’s name, introduction, and photo or avatar as their details are confirmed.</p>
            </aside>
          </div>
        </div>
      </section>

      <section id="online-learning" className="online-section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <figure className="online-figure section-reveal">
            <div className="online-image-frame" role="region" aria-label="Students learning online" aria-roledescription="carousel">
              <div className="student-slide" aria-live="off">
                <img
                  key={studentPhotos[activeStudent].src}
                  src={studentPhotos[activeStudent].src}
                  alt={studentPhotos[activeStudent].alt}
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
                <span className="student-count" aria-hidden="true">
                  {String(activeStudent + 1).padStart(2, "0")} / 09
                </span>
              </div>
              <div className="student-carousel-controls">
                <button
                  className="student-arrow student-arrow-previous"
                  type="button"
                  aria-label="Show previous student"
                  onClick={() => showAdjacentStudent(-1)}
                >
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
                <div className="student-carousel-dots" aria-label="Choose a student photo">
                  {studentPhotos.map((student, index) => (
                    <button
                      className={`student-dot${index === activeStudent ? " is-active" : ""}`}
                      key={student.src}
                      type="button"
                      aria-label={`Show student ${index + 1}`}
                      aria-current={index === activeStudent ? "true" : undefined}
                      onClick={() => setActiveStudent(index)}
                    />
                  ))}
                </div>
                <button
                  className="student-arrow"
                  type="button"
                  aria-label="Show next student"
                  onClick={() => showAdjacentStudent(1)}
                >
                  <Icon name="arrow" className="h-4 w-4" />
                </button>
              </div>
            </div>
            <figcaption>Different homes. One shared love of learning.</figcaption>
          </figure>
          <div className="online-copy section-reveal">
            <span className="eyebrow">Learning that fits real life</span>
            <h2>Quran learning, wherever <span className="heading-accent">you call home.</span></h2>
            <p>
              Join a welcoming online class from home, with a teacher and a
              schedule that work for your family.
            </p>
            <ul className="online-features">
              <li><span><Icon name="check" className="h-4 w-4" /></span>One-to-one attention or small groups</li>
              <li><span><Icon name="check" className="h-4 w-4" /></span>Morning, evening and weekend classes</li>
              <li><span><Icon name="check" className="h-4 w-4" /></span>Learn from anywhere in the world</li>
            </ul>
            <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">
              Ask about online classes <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing-section mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <div id="holiday-offer" className="holiday-offer section-reveal" aria-labelledby="holiday-offer-title">
          <div className="holiday-offer-copy">
            <span className="holiday-offer-label">Holiday bonus program</span>
            <h2 id="holiday-offer-title">Make the most of the break.<br /><span>Save 50%.</span></h2>
            <p>New students get 50% off their personalized monthly tuition quote for up to 20 lesson hours per student.</p>
            <p className="holiday-offer-quote-note">Share your preferred hours and budget to receive a custom quote.</p>
            <a href="/quote?offer=holiday" className="button button-light">
              Estimate your holiday package <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
          <div className="holiday-offer-details" aria-label="Offer dates and eligibility">
            <strong>50%</strong>
            <span>OFF CUSTOM MONTHLY TUITION</span>
            <p>Up to 20 lesson hours<br />per student</p>
            <small>Registration fee waived for 3+ students</small>
            <small>December 2026 – January 2027 only</small>
          </div>
        </div>
        <div className="pricing-card section-reveal">
          <div className="pricing-copy">
            <span className="eyebrow">Simple, transparent pricing</span>
            <h2>A small step.<br /><span className="heading-accent">A lasting connection.</span></h2>
            <p>Registration is $3 per student, waived when 3 or more students enroll together. Monthly tuition is quoted to match your preferred lesson hours and budget.</p>
            <a href="/quote" className="button">
              Get an estimated quote <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
          <div className="price-panel">
            <span className="price-label">REGISTRATION FEE PER STUDENT</span>
            <div className="price"><span className="currency">$</span>3</div>
            <p className="price-footnote">Waived when 3 or more students enroll together.</p>
          </div>
        </div>
      </section>

      <section className="closing-section section-reveal mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:pb-28 lg:px-12">
        <span className="closing-ornament" aria-hidden="true">۞</span>
        <span className="eyebrow">Your next chapter starts here</span>
        <h2>Let’s make room for<br /><span className="heading-accent">something beautiful.</span></h2>
        <p>Come as you are. Your first lesson is free.</p>
        <a href={whatsappUrl} className="button" target="_blank" rel="noreferrer">
          Message us on WhatsApp <Icon name="arrow" className="h-4 w-4" />
        </a>
        <div className="social-follow">
          <span>Follow us @damasaacademy</span>
          <div className="social-links" role="group" aria-label="Damasa Academy social media">
            {socialChannels.map((channel) => (
              <a
                className="social-link"
                href={channel.href}
                key={channel.name}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Damasa Academy on ${channel.name}`}
                title={channel.name}
              >
                <Icon name={channel.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-7 text-center sm:px-8 md:flex-row md:text-left lg:px-12">
          <a href="#home" className="flex items-center gap-3" aria-label="Damasa Academy home">
            <span className="brand-mark footer-mark" aria-hidden="true"><Icon name="book" className="h-5 w-5" /></span>
            <span className="brand-name footer-brand"><strong><span className="brand-initial">D</span>amasa</strong><span>ACADEMY</span></span>
          </a>
          <p>Online Quran & Tajweed learning for kids and adults.</p>
          <div className="footer-contact">
            <a className="footer-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">Message us on WhatsApp <span>↗</span></a>
          </div>
        </div>
      </footer>
    </main>
  );
}
