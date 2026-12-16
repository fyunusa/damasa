import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import Icon from "../components/Icon.jsx";
import { createWhatsAppUrl, publicSiteUrl } from "../config/site.js";
import { quotePricing } from "../config/quotePricing.js";

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const quoteStepLabels = [
  "Choose programmes",
  "Set your schedule",
  "Review estimate",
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

function parseSharedQuote(encodedQuote) {
  try {
    const quote = JSON.parse(encodedQuote);
    const createdDate = new Date(`${quote.createdOn}T00:00:00`);
    const programmeIds = new Set(quotePricing.programmes.map(({ id }) => id));
    const uniqueProgrammeIds = new Set(
      Array.isArray(quote.programmes)
        ? quote.programmes.map(({ id }) => id)
        : [],
    );
    const validProgrammes =
      Array.isArray(quote.programmes) &&
      quote.programmes.length > 0 &&
      quote.programmes.length <= quotePricing.programmes.length &&
      quote.programmes.every(
        ({ id, hours }) =>
          programmeIds.has(id) &&
          Number.isInteger(hours) &&
          hours >= 1 &&
          hours <= quotePricing.maxMonthlyHoursPerProgramme,
      ) &&
      uniqueProgrammeIds.size === quote.programmes.length;
    const totalHours = validProgrammes
      ? quote.programmes.reduce((total, { hours }) => total + hours, 0)
      : 0;
    const validDays =
      Array.isArray(quote.days) &&
      quote.days.length <= weekdays.length &&
      quote.days.every((day) => weekdays.includes(day)) &&
      new Set(quote.days).size === quote.days.length;
    const validAmounts = [
      quote.grossMonthlyTuition,
      quote.estimatedMonthlyTuition,
      quote.registrationTotal,
      quote.estimatedFirstMonthTotal,
    ].every((amount) => Number.isFinite(amount) && amount >= 0);
    const validDiscount =
      quote.discount === null ||
      (Number.isFinite(quote.discount?.percent) &&
        quote.discount.percent >= 0 &&
        quote.discount.percent <= 100 &&
        typeof quote.discount.label === "string");
    const validBudget =
      quote.monthlyBudget === null ||
      (Number.isFinite(quote.monthlyBudget) && quote.monthlyBudget >= 0);

    if (
      quote.version !== 1 ||
      typeof quote.createdOn !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(quote.createdOn) ||
      Number.isNaN(createdDate.getTime()) ||
      !validProgrammes ||
      totalHours < quotePricing.minimumMonthlyHoursPerStudent ||
      !validDays ||
      !Number.isInteger(quote.studentCount) ||
      quote.studentCount < 1 ||
      quote.studentCount > 10 ||
      !validAmounts ||
      !validDiscount ||
      !validBudget ||
      typeof quote.registrationWaived !== "boolean"
    ) {
      return null;
    }

    return quote;
  } catch {
    return null;
  }
}

function SharedQuotePage({ quote }) {
  const whatsappUrl = createWhatsAppUrl(
    "Hello Damasa Academy! I’ve reviewed my quote and would like to discuss it with a facilitator. Please guide me through the next steps.",
  );
  const createdDate = quote
    ? new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(
        new Date(`${quote.createdOn}T00:00:00`),
      )
    : null;

  return (
    <main className="quote-page">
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
        <a className="quote-back-link" href="/quote">Create a quote</a>
      </header>

      <section className="quote-intro mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 lg:px-12">
        <span className="eyebrow">Damasa Academy · shared estimate</span>
        <h1>Your learning<br /><span className="heading-accent">plan & estimate.</span></h1>
        <p>
          {quote
            ? `Estimate created ${createdDate}. Share this page with a facilitator to discuss your plan.`
            : "This shared quote link is invalid or incomplete."}
        </p>
      </section>

      <div className="quote-layout mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
        {quote ? (
          <>
            <section className="quote-step-card quote-shared-card">
              <div className="quote-section-heading">
                <span className="quote-step-number"><Icon name="check" className="h-4 w-4" /></span>
                <div>
                  <h2>Quote details</h2>
                  <p>This estimate is a starting point, not a confirmed booking.</p>
                </div>
              </div>
              <div className="quote-review-list">
                {quote.programmes.map(({ id, hours }) => {
                  const programme = quotePricing.programmes.find((item) => item.id === id);
                  return (
                    <div className="quote-review-row" key={id}>
                      <span>{programme.name}</span>
                      <strong>{hours} {hours === 1 ? "hour" : "hours"} / month per student</strong>
                    </div>
                  );
                })}
                <div className="quote-review-row">
                  <span>Preferred days</span>
                  <strong>{quote.days.length ? quote.days.join(", ") : "Flexible"}</strong>
                </div>
                <div className="quote-review-row">
                  <span>Students enrolling together</span>
                  <strong>{quote.studentCount}</strong>
                </div>
                {quote.monthlyBudget !== null && (
                  <div className="quote-review-row">
                    <span>Target monthly budget per student</span>
                    <strong>{formatCurrency(quote.monthlyBudget)}</strong>
                  </div>
                )}
              </div>
            </section>

            <aside className="quote-summary">
              <div className="quote-summary-card">
                <span className="quote-summary-label">Estimated first-month total</span>
                <h2 className="quote-estimate-value">
                  {formatCurrency(quote.estimatedFirstMonthTotal)}
                </h2>
                <div className="quote-breakdown">
                  <div>
                    <span>Tuition before discount</span>
                    <strong>{formatCurrency(quote.grossMonthlyTuition)}</strong>
                  </div>
                  {quote.discount && (
                    <div className="quote-discount-line">
                      <span>{quote.discount.percent}% estimate discount · {quote.discount.label}</span>
                      <strong>{formatCurrency(quote.estimatedMonthlyTuition - quote.grossMonthlyTuition)}</strong>
                    </div>
                  )}
                  <div>
                    <span>Ongoing monthly tuition</span>
                    <strong>{formatCurrency(quote.estimatedMonthlyTuition)}</strong>
                  </div>
                  <div>
                    <span>Registration fee{quote.registrationWaived ? " · waived" : ""}</span>
                    <strong>{quote.registrationWaived ? "Waived" : formatCurrency(quote.registrationTotal)}</strong>
                  </div>
                </div>
                <p className="quote-disclaimer">
                  Final tuition, schedule and any additional discounts are confirmed with a facilitator.
                </p>
                <a
                  className="button quote-submit-button"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Discuss this quote on WhatsApp <Icon name="arrow" className="h-4 w-4" />
                </a>
              </div>
            </aside>
          </>
        ) : (
          <section className="quote-step-card quote-share-invalid" role="alert">
            <h2>We couldn’t open this quote</h2>
            <p>Ask the person who shared it to create a fresh quote and QR code.</p>
            <a className="button quote-submit-button" href="/quote">Create a quote</a>
          </section>
        )}
      </div>
    </main>
  );
}

export default function QuotePage() {
  const searchParams = new URLSearchParams(window.location.search);
  const shareRequested = searchParams.has("share");
  const sharedQuote = shareRequested
    ? parseSharedQuote(searchParams.get("share"))
    : null;
  const holidayLink = searchParams.get("offer") === "holiday";
  const [programmeHours, setProgrammeHours] = useState({
    "quran-reading": quotePricing.defaultMonthlyHoursPerProgramme,
  });
  const [selectedDays, setSelectedDays] = useState([]);
  const [studentCount, setStudentCount] = useState(1);
  const [isNewStudent, setIsNewStudent] = useState(holidayLink);
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    document.title = shareRequested
      ? "Shared Tuition Estimate | Damasa Academy"
      : "Get an Estimated Quote | Damasa Academy";
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    if (description) {
      description.content = shareRequested
        ? "View a shared Damasa Academy tuition estimate and discuss the plan with a facilitator."
        : "Build a learning plan and get an estimated monthly tuition quote from Damasa Academy.";
    }
    if (canonical) canonical.href = `${publicSiteUrl}quote`;
  }, [shareRequested]);

  const selectedProgrammes = quotePricing.programmes.filter(
    (programme) => programmeHours[programme.id] > 0,
  );
  const hoursPerStudent = selectedProgrammes.reduce(
    (total, programme) => total + programmeHours[programme.id],
    0,
  );
  const hoursNeededToMeetMinimum = Math.max(
    0,
    quotePricing.minimumMonthlyHoursPerStudent - hoursPerStudent,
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
  const canSendEstimate =
    selectedProgrammes.length > 0 &&
    hoursPerStudent >= quotePricing.minimumMonthlyHoursPerStudent;
  const canContinue =
    currentStep === 1
      ? selectedProgrammes.length > 0
      : currentStep === 2
        ? hoursPerStudent >= quotePricing.minimumMonthlyHoursPerStudent
        : false;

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

  const quoteShareData = {
    version: 1,
    createdOn: new Date().toISOString().slice(0, 10),
    programmes: selectedProgrammes.map((programme) => ({
      id: programme.id,
      hours: programmeHours[programme.id],
    })),
    days: selectedDays,
    studentCount,
    monthlyBudget: monthlyBudget ? Number(monthlyBudget) : null,
    grossMonthlyTuition,
    discount: selectedDiscount
      ? { percent: selectedDiscount.percent, label: selectedDiscount.label }
      : null,
    estimatedMonthlyTuition,
    registrationTotal,
    registrationWaived,
    estimatedFirstMonthTotal,
  };
  const quoteShareUrl = `${publicSiteUrl}quote?share=${encodeURIComponent(
    JSON.stringify(quoteShareData),
  )}`;
  const sendEstimateUrl = createWhatsAppUrl(
    "Hello Damasa Academy! I’ve prepared my quote and would like to discuss it with a facilitator. I’ll share my quote QR code during our conversation. Please guide me through the next steps.",
  );

  if (shareRequested) {
    return <SharedQuotePage quote={sharedQuote} />;
  }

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
        <div className="quote-progress" aria-label={`Step ${currentStep} of 3`}>
          <div className="quote-progress-heading">
            <span>Step {currentStep} of 3</span>
            <strong>{quoteStepLabels[currentStep - 1]}</strong>
          </div>
          <div
            className="quote-progress-track"
            role="progressbar"
            aria-label="Quote completion"
            aria-valuemin="1"
            aria-valuemax="3"
            aria-valuenow={currentStep}
          >
            <span style={{ width: `${(currentStep / 3) * 100}%` }} />
          </div>
        </div>
      </section>

      <div className="quote-layout mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12">
        <form
          id="quote-form"
          className="quote-form"
          onSubmit={(event) => event.preventDefault()}
        >
          {currentStep === 1 && (
            <section className="quote-step-card">
              <div className="quote-section-heading">
                <span className="quote-step-number">01</span>
                <div>
                  <h2>What would you like to learn?</h2>
                  <p>Select one or more programmes. You can set monthly hours in the next step.</p>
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
                    </article>
                  );
                })}
              </div>
              <p className="quote-helper">
                Starter estimate: $0.50 per lesson hour. A plan needs at least 4 hours monthly per student ($2 base tuition before discounts). Final tuition is confirmed by a facilitator.
              </p>
            </section>
          )}

          {currentStep === 2 && (
            <>
              <section className="quote-step-card">
                <div className="quote-section-heading">
                  <span className="quote-step-number">02</span>
                  <div>
                    <h2>Set monthly hours</h2>
                    <p>Choose the number of lesson hours for each selected programme and each student.</p>
                  </div>
                </div>
                <div className="quote-programme-list">
                  {selectedProgrammes.map((programme) => (
                    <article className="quote-programme is-selected" key={programme.id}>
                      <div className="quote-programme-copy">
                        <strong>{programme.name}</strong>
                        <small>{formatCurrency(programme.ratePerHour)} per lesson hour</small>
                      </div>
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
                    </article>
                  ))}
                </div>
                <p className="quote-helper">
                  Your estimated tuition updates as you adjust the monthly hours.
                </p>
                {hoursNeededToMeetMinimum > 0 && (
                  <p className="quote-minimum-warning" role="alert">
                    Add at least {hoursNeededToMeetMinimum} more lesson {hoursNeededToMeetMinimum === 1 ? "hour" : "hours"} per student each month to continue.
                  </p>
                )}
              </section>

              <section className="quote-step-card">
                <div className="quote-section-heading">
                  <span className="quote-step-number">02</span>
                  <div>
                    <h2>Share your availability</h2>
                    <p>Choose preferred days; a facilitator will confirm the schedule.</p>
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
            </>
          )}

          {currentStep === 3 && (
            <section className="quote-step-card">
              <div className="quote-section-heading">
                <span className="quote-step-number">03</span>
                <div>
                  <h2>Review your learning plan</h2>
                  <p>Check your selections before sharing the estimate with a facilitator.</p>
                </div>
              </div>
              <div className="quote-review-list">
                {selectedProgrammes.map((programme) => (
                  <div className="quote-review-row" key={programme.id}>
                    <span>{programme.name}</span>
                    <strong>
                      {programmeHours[programme.id]}{" "}
                      {programmeHours[programme.id] === 1 ? "hour" : "hours"} / month per student
                    </strong>
                  </div>
                ))}
                <div className="quote-review-row">
                  <span>Preferred days</span>
                  <strong>{selectedDays.length ? selectedDays.join(", ") : "Flexible"}</strong>
                </div>
                <div className="quote-review-row">
                  <span>Students enrolling together</span>
                  <strong>{studentCount}</strong>
                </div>
                {monthlyBudget && (
                  <div className="quote-review-row">
                    <span>Target monthly budget per student</span>
                    <strong>{formatCurrency(Number(monthlyBudget))}</strong>
                  </div>
                )}
              </div>
              <div className="quote-review-actions">
                <button type="button" className="text-link" onClick={() => setCurrentStep(1)}>
                  Edit programmes
                </button>
                <button type="button" className="text-link" onClick={() => setCurrentStep(2)}>
                  Edit schedule
                </button>
              </div>
              <div className="quote-qr-panel">
                <div className="quote-qr-copy">
                  <span className="quote-summary-label">Your shareable quote</span>
                  <h3>Show this code to your facilitator</h3>
                  <p>
                    Scan it to open a read-only copy of your estimate, including your selections and any budget entered. It contains no email address. Keep this page open or take a screenshot for your WhatsApp discussion.
                  </p>
                </div>
                <div className="quote-qr-code">
                  <QRCodeSVG
                    value={quoteShareUrl}
                    size={176}
                    level="M"
                    includeMargin
                    title="QR code for your Damasa Academy quote"
                  />
                  <a
                    className="quote-qr-link"
                    href={quoteShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open shareable quote
                  </a>
                </div>
              </div>
            </section>
          )}

          <div className="quote-step-actions">
            {currentStep > 1 ? (
              <button
                type="button"
                className="quote-step-back"
                onClick={() => setCurrentStep((step) => step - 1)}
              >
                Back
              </button>
            ) : (
              <span />
            )}
            {currentStep < 3 && (
              <button
                type="button"
                className="button quote-step-continue"
                disabled={!canContinue}
                onClick={() => setCurrentStep((step) => step + 1)}
              >
                {currentStep === 1 ? "Continue to schedule" : "Review estimate"}
                <Icon name="arrow" className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        <aside className="quote-summary" aria-live="polite">
          <div className="quote-summary-card">
            <span className="quote-summary-label">
              {currentStep === 3 ? "Your estimate" : "Estimate preview"}
            </span>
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
                <p>
                  {selectedProgrammes.length > 0
                    ? `Choose at least ${quotePricing.minimumMonthlyHoursPerStudent} lesson hours per student each month to continue.`
                    : "Select at least one programme to see a tailored estimate."}
                </p>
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
            {canSendEstimate && currentStep === 3 && (
              <a
                className="button quote-submit-button"
                href={sendEstimateUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message a facilitator on WhatsApp <Icon name="arrow" className="h-4 w-4" />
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
