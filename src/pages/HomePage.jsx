import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "../components/Icon.jsx";
import { publicSiteUrl, whatsappUrl } from "../config/site.js";
import { courses, reasons, socialChannels, studentPhotos, teamMembers } from "../data/homeContent.js";

gsap.registerPlugin(ScrollTrigger);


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


export default function HomePage() {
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
