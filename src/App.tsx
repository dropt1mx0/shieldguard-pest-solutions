import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Menu,
  Phone,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  PEST_PROBLEMS,
  SERVICE_PLANS,
  SERVICE_ZONES,
  type PestId,
  type ServiceZone,
} from './data/pestData';
import {
  AwningTransition,
  HedgeTransition,
  HeroHomeDiorama,
  PestVectorIcon,
  RidgeTransition,
  ShieldLogoMark,
  SlateTransition,
} from './components/PestArtwork';
import { SprayChaseOverlay } from './components/SprayChaseOverlay';

const US_PHONE = '+1 (555) 555-5555';
const SAMPLE_ZIPS = ['78701', '78746', '78681', '78613', '78620'];

export const App: React.FC = () => {
  const [selectedPestId, setSelectedPestId] = useState<PestId>('roaches');
  const [scrollY, setScrollY] = useState(0);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Service Area state
  const [zipInput, setZipInput] = useState('78701');
  const [selectedCity, setSelectedCity] = useState('Downtown Austin');

  // Official Work Order Inspection Form state
  const [issueInput, setIssueInput] = useState('Cockroaches (from $149)');
  const [propertyType, setPropertyType] = useState('Single-Family Home');
  const [zipOrder, setZipOrder] = useState('78701');
  const [arrivalWindow, setArrivalWindow] = useState('Same-Day Dispatch');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [ticketId, setTicketId] = useState<string | null>(null);

  const activePest =
    PEST_PROBLEMS.find((p) => p.id === selectedPestId) ?? PEST_PROBLEMS[0];

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const cleanedZip = zipInput.replace(/\D/g, '').slice(0, 5);
  const matchedZone: ServiceZone | undefined = useMemo(() => {
    if (cleanedZip.length === 5) {
      const exact = SERVICE_ZONES.find((z) => z.zips.includes(cleanedZip));
      if (exact) return exact;
      if (cleanedZip.startsWith('787') || cleanedZip.startsWith('786')) {
        return {
          city: `Austin Metro (${cleanedZip})`,
          county: 'Central Texas Corridor',
          zips: [cleanedZip],
          dispatchTime: 'Same-Day / Next-Day Dispatch',
          x: 50,
          y: 50,
        };
      }
      return undefined;
    }
    return SERVICE_ZONES.find((z) => z.city === selectedCity) ?? SERVICE_ZONES[0];
  }, [cleanedZip, selectedCity]);

  const activeZone =
    SERVICE_ZONES.find((z) => z.city === selectedCity) ?? matchedZone ?? SERVICE_ZONES[0];

  const jumpToOrder = (summary: string, zip?: string) => {
    setIssueInput(summary);
    if (zip) setZipOrder(zip);
    setTicketId(null);
    document.getElementById('request')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketId(`SG-${Math.floor(1000 + Math.random() * 8999)}`);
  };

  return (
    <div className="sg-app">
      {/* ============================================================
          SINGLE STICKY TOPBAR
         ============================================================ */}
      <header className={`topbar ${scrollY > 24 ? 'is-scrolled' : ''}`}>
        <div className="container topbar__inner">
          <a href="#home" className="topbar__brand">
            <ShieldLogoMark size={36} />
            <div className="topbar__brand-copy">
              <strong>ShieldGuard</strong>
              <span>PEST SOLUTIONS</span>
            </div>
          </a>

          <nav className="topbar__nav" aria-label="Primary Navigation">
            <a href="#problems">Problem Finder</a>
            <a href="#services">Services</a>
            <a href="#coverage">Service Area</a>
            <a href="#request">Inspection</a>
          </nav>

          <div className="topbar__actions">
            <button
              type="button"
              className={`fx-btn ${fxEnabled ? 'is-on' : ''}`}
              onClick={() => setFxEnabled((v) => !v)}
              title="Toggle scroll spray chase animation"
            >
              <Sparkles size={13} />
              <span>Spray FX: {fxEnabled ? 'ON' : 'OFF'}</span>
            </button>

            <a href="tel:+15555555555" className="topbar__phone">
              <Phone size={14} />
              <span>{US_PHONE}</span>
            </a>

            <a href="#request" className="ink-btn ink-btn--amber topbar__cta">
              <span>Free Audit</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="topbar__burger"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="topbar__mobile">
            <div className="container topbar__mobile-inner">
              <a href="#problems" onClick={() => setMobileMenuOpen(false)}>
                Problem Finder
              </a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>
                Services &amp; Pricing
              </a>
              <a href="#coverage" onClick={() => setMobileMenuOpen(false)}>
                Austin Service Area
              </a>
              <a href="#request" onClick={() => setMobileMenuOpen(false)}>
                Request Inspection
              </a>
              <button
                type="button"
                className={`fx-btn ${fxEnabled ? 'is-on' : ''}`}
                onClick={() => setFxEnabled((v) => !v)}
              >
                <Sparkles size={13} />
                <span>Spray Chase Animation: {fxEnabled ? 'ON' : 'OFF'}</span>
              </button>
              <a
                href="tel:+15555555555"
                className="topbar__mobile-phone"
                onClick={() => setMobileMenuOpen(false)}
              >
                Call Dispatch: {US_PHONE}
              </a>
              <a
                href="#request"
                className="ink-btn ink-btn--amber topbar__mobile-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>Book Free Audit</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ============================================================
            BAND 1: HERO (#home) — Botanical Jade + Protected Home Diorama
           ============================================================ */}
        <section id="home" className="band band--jade">
          <div className="container hero-layout">
            <div className="hero-left">
              <div className="hero-trust-row">
                <span className="hero-pill">
                  <Star size={13} fill="currentColor" />
                  <span>4.9 / 5.0 · 1,400+ Texas Homes Protected</span>
                </span>
                <span className="hero-license">TX TPCL #084912</span>
              </div>

              <h1 className="hero-heading">
                Zero Pests.
                <span>Pure Peace of Mind.</span>
              </h1>

              <p className="hero-copy">
                Fast, EPA-registered pest defense for Austin &amp; Central Texas homes and
                businesses. Targeted crack-and-crevice treatments, termite barriers, and full
                rodent exclusion—safe for kids and pets once dry.
              </p>

              <div className="hero-btn-group">
                <a href="#request" className="ink-btn ink-btn--amber">
                  <span>Book Free Inspection</span>
                  <ArrowUpRight size={17} />
                </a>
                <a href="#problems" className="ink-btn ink-btn--cream">
                  <span>Identify Your Pest</span>
                </a>
              </div>

              <div className="hero-note-row">
                <svg width="30" height="22" viewBox="0 0 36 26" fill="none" aria-hidden="true">
                  <path
                    d="M32 22C19 22 9 16 6 4M6 4L1 10M6 4L13 8"
                    stroke="#16201d"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Scroll down to watch our spray can chase the roach!</span>
              </div>
            </div>

            <div className="hero-right">
              <HeroHomeDiorama parallaxY={scrollY} />
            </div>
          </div>

          <HedgeTransition />
        </section>

        {/* ============================================================
            BAND 2: PROBLEM FINDER (#problems) — Warm Paper Cream + Field Clipboard
           ============================================================ */}
        <section id="problems" className="band band--cream">
          <div className="container band-pad">
            <div className="band-header">
              <div>
                <span className="band-tag">01 / PROBLEM FINDER</span>
                <h2>What kind of pest spotted you first?</h2>
              </div>
              <p>
                Pick a pest tile to review warning signs, our exact EPA-registered protocol, and
                turnaround speed on the technician clipboard.
              </p>
            </div>

            <div className="problem-board">
              {/* Left 2x3 Selector Grid */}
              <div className="pest-grid" role="tablist" aria-label="Pest problem categories">
                {PEST_PROBLEMS.map((pest) => {
                  const isActive = pest.id === selectedPestId;
                  return (
                    <button
                      key={pest.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`pest-tile ${isActive ? 'is-active' : ''}`}
                      onClick={() => setSelectedPestId(pest.id)}
                    >
                      <div className="pest-tile__top">
                        <span className="pest-tile__icon">
                          <PestVectorIcon id={pest.id} />
                        </span>
                        <span className="pest-tile__price">{pest.startingPrice}</span>
                      </div>
                      <strong>{pest.name}</strong>
                      <small>{pest.speciesNote}</small>
                      <span className="pest-tile__eta">{pest.responseWindow}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Technician Field Clipboard */}
              <div className="clipboard-wrap" role="tabpanel" aria-label={activePest.name}>
                <div className="clipboard-clip" aria-hidden="true">
                  <div className="clipboard-clip__ring" />
                </div>

                <div className="clipboard-sheet">
                  <div className="clipboard-sheet__head">
                    <div>
                      <span className="clipboard-tag">{activePest.severity}</span>
                      <h3>{activePest.name}</h3>
                      <p className="clipboard-species">{activePest.speciesNote}</p>
                    </div>
                    <div className="clipboard-price">
                      <span>Starting at</span>
                      <strong>{activePest.startingPrice}</strong>
                    </div>
                  </div>

                  <p className="clipboard-summary">{activePest.summary}</p>

                  <div className="clipboard-cols">
                    <div className="clipboard-box">
                      <h4>Common Warning Signs</h4>
                      <ul>
                        {activePest.signs.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="clipboard-box clipboard-box--green">
                      <h4>3-Step Field Protocol</h4>
                      <ul>
                        {activePest.protocol.map((p) => (
                          <li key={p}>
                            <Check size={14} />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="clipboard-footer">
                    <span className="clipboard-safety">
                      <ShieldCheck size={16} />
                      <span>{activePest.safeWindow}</span>
                    </span>
                    <button
                      type="button"
                      className="ink-btn ink-btn--jade"
                      onClick={() =>
                        jumpToOrder(`${activePest.name} (${activePest.startingPrice})`)
                      }
                    >
                      <span>Schedule {activePest.name} Audit</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <AwningTransition />
        </section>

        {/* ============================================================
            BAND 3: SERVICES & PLANS (#services) — Warm Marigold Gold
           ============================================================ */}
        <section id="services" className="band band--marigold">
          <div className="container band-pad">
            <div className="band-header">
              <div>
                <span className="band-tag band-tag--dark">02 / SERVICES &amp; PRICING</span>
                <h2>Clear flat-rate protection plans</h2>
              </div>
              <p>
                Built for Central Texas heat, limestone foundations, and year-round pest
                pressure. Zero surprise fees and free 48-hour callbacks.
              </p>
            </div>

            <div className="services-cards">
              {SERVICE_PLANS.map((plan) => (
                <article
                  key={plan.id}
                  className={`service-poster ${plan.featured ? 'is-featured' : ''}`}
                >
                  <div className="service-poster__head">
                    <span className="service-poster__code">{plan.code}</span>
                    <span className={`service-poster__badge ${plan.featured ? 'is-hot' : ''}`}>
                      {plan.badge}
                    </span>
                  </div>

                  <h3>{plan.title}</h3>
                  <p className="service-poster__audience">{plan.audience}</p>

                  <div className="service-poster__price">
                    <strong>{plan.price}</strong>
                    <span>{plan.cadence}</span>
                  </div>

                  <p className="service-poster__desc">{plan.description}</p>

                  <ul className="service-poster__list">
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <Check size={15} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`ink-btn ${
                      plan.featured ? 'ink-btn--jade' : 'ink-btn--cream'
                    } service-poster__btn`}
                    onClick={() => jumpToOrder(`${plan.title} (${plan.price})`)}
                  >
                    <span>Book This Plan</span>
                    <ArrowUpRight size={16} />
                  </button>
                </article>
              ))}
            </div>

            <div className="guarantee-strip">
              <div className="guarantee-strip__stamp">
                <ShieldCheck size={22} />
                <span>100% RE-SERVICE GUARANTEE</span>
              </div>
              <p>
                If pests return between quarterly visits, our technician comes back within 48 hours
                at <strong>$0 additional charge</strong>.
              </p>
            </div>
          </div>

          <RidgeTransition />
        </section>

        {/* ============================================================
            BAND 4: SERVICE AREA (#coverage) — Deep Sage + Field Tablet Radar
           ============================================================ */}
        <section id="coverage" className="band band--sage">
          <div className="container band-pad">
            <div className="band-header band-header--light">
              <div>
                <span className="band-tag band-tag--mint">03 / SERVICE AREA</span>
                <h2>Austin &amp; Central Texas Dispatch</h2>
              </div>
              <p>
                Six local service trucks stationed across Travis, Williamson, and Hays counties.
                Check your 5-digit US ZIP code or tap a hub on our dispatch tablet.
              </p>
            </div>

            <div className="coverage-layout">
              <div className="coverage-controls">
                <div className="zip-panel">
                  <label htmlFor="zip-lookup" className="zip-panel__label">
                    VERIFY US ZIP CODE COVERAGE
                  </label>
                  <div className="zip-panel__bar">
                    <Search size={17} />
                    <input
                      id="zip-lookup"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      value={zipInput}
                      onChange={(e) => setZipInput(e.target.value)}
                      placeholder="Enter ZIP (e.g. 78701)"
                    />
                    <button
                      type="button"
                      className="ink-btn ink-btn--amber zip-panel__btn"
                      onClick={() =>
                        jumpToOrder(
                          `Inspection in ${activeZone.city} (ZIP ${
                            cleanedZip || activeZone.zips[0]
                          })`,
                          cleanedZip || activeZone.zips[0]
                        )
                      }
                    >
                      <span>Dispatch Here</span>
                    </button>
                  </div>

                  <div className="zip-panel__samples">
                    <span>Try ZIP:</span>
                    {SAMPLE_ZIPS.map((zip) => (
                      <button
                        key={zip}
                        type="button"
                        className={`zip-pill ${cleanedZip === zip ? 'is-active' : ''}`}
                        onClick={() => {
                          setZipInput(zip);
                          const found = SERVICE_ZONES.find((z) => z.zips.includes(zip));
                          if (found) setSelectedCity(found.city);
                        }}
                      >
                        {zip}
                      </button>
                    ))}
                  </div>

                  {cleanedZip.length === 5 && (
                    <div className={`zip-feedback ${matchedZone ? 'is-ok' : 'is-out'}`}>
                      {matchedZone
                        ? `✓ Covered: ${matchedZone.city} (${matchedZone.dispatchTime}) — $0 travel fee`
                        : `Outside standard metro loop — call ${US_PHONE} for custom dispatch.`}
                    </div>
                  )}
                </div>

                <div className="city-grid">
                  {SERVICE_ZONES.map((zone) => (
                    <button
                      key={zone.city}
                      type="button"
                      className={`city-card ${activeZone.city === zone.city ? 'is-active' : ''}`}
                      onClick={() => {
                        setSelectedCity(zone.city);
                        setZipInput(zone.zips[0]);
                      }}
                    >
                      <strong>{zone.city}</strong>
                      <small>{zone.zips.join(', ')}</small>
                      <span>{zone.dispatchTime}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Rugged Field Tablet Dispatch Radar */}
              <div className="field-tablet">
                <div className="field-tablet__bezel">
                  <div className="field-tablet__top">
                    <span className="field-tablet__live">
                      <Radio size={13} /> AUSTIN FLEET RADAR
                    </span>
                    <span className="field-tablet__city">{activeZone.city}</span>
                  </div>

                  <div className="field-tablet__screen">
                    <svg viewBox="0 0 100 100" className="tablet-svg" aria-hidden="true">
                      <circle cx="49" cy="52" r="15" className="radar-ring" />
                      <circle cx="49" cy="52" r="30" className="radar-ring" />
                      <circle cx="49" cy="52" r="44" className="radar-ring" />
                      <path d="M58 4 L46 96" className="radar-highway" />
                      <path d="M12 42 L88 58" className="radar-highway" />
                      <path d="M8 38 Q32 54 49 52 T94 64" className="radar-river" />
                    </svg>

                    {SERVICE_ZONES.map((zone) => {
                      const isSelected = activeZone.city === zone.city;
                      return (
                        <button
                          key={zone.city}
                          type="button"
                          className={`radar-node ${zone.hub ? 'is-hub' : ''} ${
                            isSelected ? 'is-selected' : ''
                          }`}
                          style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                          onClick={() => {
                            setSelectedCity(zone.city);
                            setZipInput(zone.zips[0]);
                          }}
                          aria-label={`${zone.city} (${zone.zips[0]})`}
                        >
                          <span className="radar-node__dot" />
                          <span className="radar-node__label">{zone.city.split(' ')[0]}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="field-tablet__footer">
                    <span>
                      <MapPin size={14} /> ZIPs: {activeZone.zips.join(', ')}
                    </span>
                    <strong>{activeZone.dispatchTime}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <SlateTransition />
        </section>

        {/* ============================================================
            BAND 5: WORK ORDER INSPECTION REQUEST & FOOTER (#request)
           ============================================================ */}
        <section id="request" className="band band--pine">
          <div className="container band-pad">
            <div className="order-layout">
              <div className="order-copy">
                <span className="band-tag band-tag--mint">04 / REQUEST INSPECTION</span>
                <h2>Get a free 45-minute on-site audit</h2>
                <p className="order-lead">
                  A state-licensed ShieldGuard technician inspects your foundation, attic, and
                  plumbing voids—then gives you an exact flat-rate quote with zero obligation.
                </p>

                <div className="order-meta-list">
                  <div className="order-meta-item">
                    <Phone size={18} />
                    <div>
                      <span>24/7 Dispatch Line</span>
                      <a href="tel:+15555555555">{US_PHONE}</a>
                    </div>
                  </div>
                  <div className="order-meta-item">
                    <MapPin size={18} />
                    <div>
                      <span>Austin Operations Hub</span>
                      <strong>2408 S Congress Ave, Suite B, Austin, TX 78704</strong>
                    </div>
                  </div>
                  <div className="order-meta-item">
                    <Clock size={18} />
                    <div>
                      <span>Field Hours</span>
                      <strong>Mon–Sat · 7:30 AM – 7:00 PM</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Perforated Official Work Order Card */}
              <div className="ticket-card">
                <div className="ticket-card__stub">
                  <span>SHIELDGUARD OFFICIAL WORK ORDER</span>
                  <strong>$0 INSPECTION FEE</strong>
                </div>

                {ticketId ? (
                  <div className="ticket-confirmed">
                    <CheckCircle2 size={38} />
                    <span className="ticket-code">DISPATCH #{ticketId}</span>
                    <h3>Technician Request Confirmed</h3>
                    <p>
                      Thank you, <strong>{clientName || 'neighbor'}</strong>. We will call or text{' '}
                      <strong>{clientPhone || US_PHONE}</strong> within 15 minutes to confirm your{' '}
                      <strong>{arrivalWindow}</strong> window in ZIP <strong>{zipOrder}</strong>.
                    </p>
                    <div className="ticket-confirmed__box">
                      <span>Requested Treatment:</span>
                      <strong>
                        {issueInput} · {propertyType}
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="ink-btn ink-btn--jade"
                      onClick={() => setTicketId(null)}
                    >
                      Submit Another Ticket
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitOrder} className="ticket-form">
                    <label className="ticket-field">
                      <span>Pest Issue or Service Plan</span>
                      <input
                        type="text"
                        list="sg-pest-list"
                        required
                        value={issueInput}
                        onChange={(e) => setIssueInput(e.target.value)}
                        placeholder="e.g. Cockroaches, Termites, Quarterly Shield"
                      />
                      <datalist id="sg-pest-list">
                        {PEST_PROBLEMS.map((p) => (
                          <option key={p.id} value={`${p.name} (${p.startingPrice})`} />
                        ))}
                      </datalist>
                    </label>

                    <div className="ticket-row">
                      <label className="ticket-field">
                        <span>Property Type</span>
                        <select
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                        >
                          <option value="Single-Family Home">Single-Family Home</option>
                          <option value="Townhome / Condo">Townhome / Condo</option>
                          <option value="Restaurant / Commercial">Restaurant / Commercial</option>
                          <option value="Warehouse / Office">Warehouse / Office</option>
                        </select>
                      </label>

                      <label className="ticket-field">
                        <span>US ZIP Code *</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          maxLength={5}
                          required
                          value={zipOrder}
                          onChange={(e) => setZipOrder(e.target.value)}
                          placeholder="78701"
                        />
                      </label>
                    </div>

                    <label className="ticket-field">
                      <span>Preferred Arrival Window</span>
                      <select
                        value={arrivalWindow}
                        onChange={(e) => setArrivalWindow(e.target.value)}
                      >
                        <option value="Same-Day Dispatch">Urgent Same-Day Dispatch</option>
                        <option value="Morning (8 AM – 12 PM)">Morning (8 AM – 12 PM)</option>
                        <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
                        <option value="Evening (4 PM – 7 PM)">Evening (4 PM – 7 PM)</option>
                      </select>
                    </label>

                    <div className="ticket-row">
                      <label className="ticket-field">
                        <span>Your Name *</span>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Jordan Miller"
                        />
                      </label>

                      <label className="ticket-field">
                        <span>US Phone Number *</span>
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+1 (555) 555-5555"
                        />
                      </label>
                    </div>

                    <button type="submit" className="ink-btn ink-btn--amber ticket-submit">
                      <span>Dispatch Technician</span>
                      <ArrowRight size={17} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <footer className="site-footer">
            © {new Date().getFullYear()} ShieldGuard Pest Solutions LLC · Texas TPCL #084912 ·{' '}
            {US_PHONE}
          </footer>
        </section>
      </main>

      <SprayChaseOverlay enabled={fxEnabled} />
    </div>
  );
};

export default App;
