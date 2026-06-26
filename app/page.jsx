"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Camera,
  FileText,
  Flame,
  GlassWater,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Star,
  Utensils,
  X
} from "lucide-react";

const links = {
  order: "https://order.toasttab.com/online/latikka-339-york-blvd",
  menu: "https://www.latikka.ca/menu_hamilton.pdf",
  drinksMenu: "https://www.latikka.ca/drinks_menu_hamilton.pdf",
  instagram: "https://www.instagram.com/latikka_hamilton/",
  directions: "https://maps.google.com/?q=339+York+Blvd,+Hamilton,+ON",
  call: "tel:+19055770808",
  catering: "tel:+15197028319",
  kitchener: "https://www.latikka.ca/"
};

const assets = {
  logo: "https://www.latikka.ca/assets/logo-CTkjUIjx.png",
  hero: "https://www.latikka.ca/assets/compressed-compressed-1-12-HRgR-NEC.jpg",
  noodles: "https://www.latikka.ca/assets/chowmin-DgZECbPr.png",
  momos: "https://www.latikka.ca/assets/tandoori%20momos-BvNiuRrB.png",
  appetizers: "https://www.latikka.ca/assets/indian_appetizers-BhnWx5TC.jpeg",
  paniPuri: "https://www.latikka.ca/assets/pani%20puri-5DOYhrgB.jpg",
  butterChicken: "https://www.latikka.ca/assets/main%20course-U84u5R7-.jpg",
  shashlik: "https://www.latikka.ca/assets/paneer%20shashlik-OyNVwxaR.jpg",
  kurkure: "https://www.latikka.ca/assets/kurkure_momos-DA2mTcaY.jpeg"
};

const navItems = [
  ["Menu", "#menu"],
  ["Happy Hours", "#happy-hours"],
  ["Events", "#events"],
  ["Location", "#location"],
  ["Our Story", "#story"],
  ["Contact", "#contact"]
];

const offerCards = [
  {
    number: "01",
    title: "Hakka Noodles",
    body: "Stir-fried noodles loaded with vegetables and tossed in a savory Hakka sauce.",
    image: assets.noodles,
    alt: "Hakka noodles at La Tikka"
  },
  {
    number: "02",
    title: "Tandoori Momos",
    body: "Crisp, saucy, and smoky momos made for sharing before the main course.",
    image: assets.momos,
    alt: "Tandoori momos at La Tikka"
  },
  {
    number: "03",
    title: "Samosa Chaat",
    body: "Crisp samosas with tamarind, mint chutney, yogurt, and spiced chickpeas.",
    image: assets.appetizers,
    alt: "Samosa chaat at La Tikka"
  },
  {
    number: "04",
    title: "Pani Puri",
    body: "Hollow crisp puri filled with potatoes, chickpeas, tamarind, and mint water.",
    image: assets.paniPuri,
    alt: "Pani puri at La Tikka"
  }
];

const menuHighlights = [
  ["Chaat Chataka", "Samosa chaat, dahi bhalla, pani puri, Bombay bhel"],
  ["Sizzlers", "Hakka style, paneer shashlik, special chicken sizzlers"],
  ["Tandoor Se", "Paneer tikka, soya chaap, chicken tikka, fish tikka"],
  ["Momos", "Steamed, fried, chili, kurkure, tandoori, butter chicken"],
  ["Mains", "Butter chicken, paneer lababdar, dal makhani, lamb curry"],
  ["Bar & Bites", "Happy hour food, beer, mocktails, cocktails, and late-night plates"]
];

const chefPicks = [
  {
    title: "Butter Chicken",
    tag: "Chef Special",
    reviews: "45 reviews",
    image: assets.butterChicken,
    alt: "Butter chicken"
  },
  {
    title: "Paneer Shashlik Sizzler",
    tag: "Sizzler Favorite",
    reviews: "69 reviews",
    image: assets.shashlik,
    alt: "Paneer shashlik sizzler"
  },
  {
    title: "Kurkure Momo",
    tag: "New Arrival",
    reviews: "88 reviews",
    image: assets.kurkure,
    alt: "Kurkure momo"
  }
];

const happyHours = [
  ["$9.99", "Food Deals", "Pav bhaji, channa bhature, Hakka Chinese"],
  ["$4", "Beer", "Kingfisher, Budweiser, Heineken, Canadian Molson"],
  ["$8", "Mocktails", "Mint, mango, watermelon, and ginger mojitos"],
  ["$9", "Cocktails", "Vodka mojito, margaritas, spicy margarita, rum breeze"]
];

const recentEvents = [
  {
    title: "Bollywood DJ Night",
    date: "June 6, 2026",
    type: "Entertainment",
    body: "DJ Devansh brought Bollywood beats, food, and late-night Hamilton energy."
  },
  {
    title: "Bollywood Drum Night",
    date: "May 30, 2026",
    type: "Live Music",
    body: "A night of live drum beats, bold flavors, refreshing drinks, and free entry."
  },
  {
    title: "Grand Opening Week",
    date: "May 8-15, 2026",
    type: "Hamilton Launch",
    body: "The Hamilton branch opened with events, community moments, and opening-week food offers."
  }
];

function ButtonLink({ href, children, variant = "primary", className = "", icon: Icon }) {
  const isExternal = href?.startsWith("http");

  return (
    <a
      className={`button button-${variant} ${className}`}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      {Icon ? <Icon size={18} strokeWidth={1.8} /> : null}
      <span>{children}</span>
    </a>
  );
}

function SectionHeading({ eyebrow, title, children, light = false }) {
  return (
    <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {children ? <span>{children}</span> : null}
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: "La Tikka Indian Restaurant + Bar & Grill Hamilton",
      image: "https://www.latikka.ca/og-cover.jpg",
      url: "https://www.latikka.ca",
      telephone: "+19055770808",
      servesCuisine: ["Indian", "Indo-Chinese", "Fusion"],
      priceRange: "$$",
      acceptsReservations: "True",
      menu: "https://www.latikka.ca/menu_hamilton.pdf",
      address: {
        "@type": "PostalAddress",
        streetAddress: "339 York Blvd",
        addressLocality: "Hamilton",
        addressRegion: "ON",
        postalCode: "L8R 2X9",
        addressCountry: "CA"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 43.2633675,
        longitude: -79.878219
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Thursday"],
          opens: "12:00",
          closes: "01:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Friday", "Saturday", "Sunday"],
          opens: "12:00",
          closes: "02:00"
        }
      ],
      sameAs: ["https://www.instagram.com/latikka_hamilton/"]
    }),
    []
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="La Tikka Hamilton home">
            <img src={assets.logo} alt="La Tikka Indian Fusion" />
          </a>

          <div className="desktop-nav">
            {navItems.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <div className="location-switch" aria-label="Location">
              <a href={links.kitchener}>Kitchener</a>
              <span>Hamilton</span>
            </div>
            <ButtonLink href={links.order} className="header-order">
              Order Now
            </ButtonLink>
          </div>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {menuOpen ? (
          <div className="mobile-panel">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <ButtonLink href={links.order} icon={Utensils}>
              Order Hamilton
            </ButtonLink>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="hero" aria-label="La Tikka Hamilton">
          <img className="hero-image" src={assets.hero} alt="La Tikka restaurant interior" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">Hamilton, Ontario</p>
            <h1>
              La Tikka.
              <span>Alag hai!</span>
            </h1>
            <p className="hero-copy">
              Indian fusion, sizzlers, tandoor, chaat, bar bites, and late-night energy at
              339 York Blvd.
            </p>
            <div className="hero-actions">
              <ButtonLink href={links.order} icon={Utensils}>
                Order Now
              </ButtonLink>
              <ButtonLink href={links.menu} variant="outline" icon={FileText}>
                View Full Menu
              </ButtonLink>
            </div>
          </div>
          <a className="scroll-cue" href="#offers" aria-label="Scroll to offers">
            <ChevronDown size={26} />
          </a>
        </section>

        <section className="quick-strip" aria-label="Hamilton branch details">
          <div>
            <MapPin size={18} />
            <span>339 York Blvd, Hamilton, ON L8R 2X9</span>
          </div>
          <div>
            <Clock3 size={18} />
            <span>Open late Friday-Sunday until 2 AM</span>
          </div>
          <div>
            <Phone size={18} />
            <a href={links.call}>905-577-0808</a>
          </div>
        </section>

        <section id="offers" className="section section-parchment">
          <SectionHeading
            eyebrow="Visit Us For"
            title="What We Offer You"
          >
            From street-style chaat to sizzling platters, every dish celebrates Indian flavor
            with a Hamilton-night-out pulse.
          </SectionHeading>

          <div className="offer-grid">
            {offerCards.map((card) => (
              <article className="offer-card" key={card.title}>
                <img src={card.image} alt={card.alt} />
                <div>
                  <span>{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  <a href="#menu">
                    View Menu <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="happy-hours" className="section happy-section">
          <div className="happy-copy">
            <p className="eyebrow">Daily 3 PM - 7 PM</p>
            <h2>Happy Hours</h2>
            <p>
              Satisfy your crave, make it your fave. Drop in for Hamilton happy hour deals on
              food, beer, mocktails, and cocktails.
            </p>
            <div className="happy-actions">
              <ButtonLink href={links.drinksMenu} variant="outline" icon={GlassWater}>
                Drinks Menu
              </ButtonLink>
              <ButtonLink href={links.call} variant="ghost" icon={Phone}>
                Call Hamilton
              </ButtonLink>
            </div>
          </div>

          <div className="happy-grid">
            {happyHours.map(([price, title, body]) => (
              <article className="happy-card" key={title}>
                <span>{price}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section picks-section">
          <SectionHeading
            eyebrow="Chef Recommendation"
            title="Popular Cuisine Dishes"
            light
          >
            Handpicked plates that bring the La Tikka flavor people come back for.
          </SectionHeading>

          <div className="picks-grid">
            {chefPicks.map((item) => (
              <article className="pick-card" key={item.title}>
                <img src={item.image} alt={item.alt} />
                <div>
                  <span>{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>
                    <Star size={15} fill="currentColor" /> {item.reviews}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="story" className="section story-section">
          <div className="story-panel">
            <p className="eyebrow">Hamilton Launch</p>
            <h2>Opening Our Hamilton Branch</h2>
            <p>
              La Tikka Hamilton brings the same rich flavours, warm service, and handcrafted
              dishes to a new neighbourhood home in the heart of the city.
            </p>
            <p>
              Come for sizzlers and chaat, stay for the bar, music nights, happy hour, and a
              table full of food that feels unmistakably La Tikka.
            </p>
          </div>

          <div className="story-stats">
            <div>
              <strong>339</strong>
              <span>York Blvd</span>
            </div>
            <div>
              <strong>2 AM</strong>
              <span>Late weekends</span>
            </div>
            <div>
              <strong>50+</strong>
              <span>Menu favorites</span>
            </div>
          </div>
        </section>

        <section id="menu" className="section menu-section">
          <SectionHeading eyebrow="Food Menu" title="Explore Hamilton Menu" light>
            Chaat, sizzlers, tandoor, Hakka, momos, mains, breads, rice, desserts, drinks,
            and thali specials.
          </SectionHeading>

          <div className="menu-shell">
            {menuHighlights.map(([title, body]) => (
              <article key={title} className="menu-item">
                <Flame size={18} />
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="center-actions">
            <ButtonLink href={links.menu} icon={FileText}>
              Full Hamilton Menu
            </ButtonLink>
            <ButtonLink href={links.order} variant="outline" icon={Utensils}>
              Order Online
            </ButtonLink>
          </div>
        </section>

        <section id="events" className="section events-section">
          <SectionHeading
            eyebrow="Our Events"
            title="Moments Worth Celebrating"
            light
          >
            Hamilton has already hosted opening-week celebrations, DJ nights, drums, singing,
            and live music.
          </SectionHeading>

          <div className="events-grid">
            {recentEvents.map((event) => (
              <article className="event-card" key={event.title}>
                <div>
                  <span>{event.type}</span>
                  <CalendarDays size={20} />
                </div>
                <h3>{event.title}</h3>
                <p className="event-date">{event.date}</p>
                <p>{event.body}</p>
              </article>
            ))}
          </div>
          <div className="center-actions">
            <ButtonLink href={links.instagram} variant="ghost" icon={Camera}>
              Follow Hamilton
            </ButtonLink>
          </div>
        </section>

        <section id="location" className="section location-section">
          <div className="location-copy">
            <p className="eyebrow">Find Us</p>
            <h2>La Tikka Hamilton</h2>
            <p>Indian Restaurant + Bar & Grill at 339 York Blvd, Hamilton, ON L8R 2X9.</p>

            <div className="hours-card">
              <h3>Hours</h3>
              <dl>
                <div>
                  <dt>Monday, Tuesday & Thursday</dt>
                  <dd>12:00 PM - 1:00 AM</dd>
                </div>
                <div>
                  <dt>Wednesday</dt>
                  <dd>Closed</dd>
                </div>
                <div>
                  <dt>Friday - Sunday</dt>
                  <dd>12:00 PM - 2:00 AM</dd>
                </div>
              </dl>
            </div>

            <div className="location-actions">
              <ButtonLink href={links.directions} icon={MapPin}>
                Directions
              </ButtonLink>
              <ButtonLink href={links.call} variant="outline" icon={Phone}>
                905-577-0808
              </ButtonLink>
            </div>
          </div>

          <div className="map-frame">
            <iframe
              title="La Tikka Hamilton map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=339%20York%20Blvd%2C%20Hamilton%2C%20ON&output=embed"
            />
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div>
            <p className="eyebrow">Reservations & Catering</p>
            <h2>Make It a La Tikka Night</h2>
            <p>
              Reserve by phone, order online, or call the catering team for private events,
              parties, and group dining.
            </p>
          </div>

          <div className="contact-actions">
            <ButtonLink href={links.call} icon={Phone}>
              Reserve Hamilton
            </ButtonLink>
            <ButtonLink href={links.order} variant="outline" icon={Utensils}>
              Order Online
            </ButtonLink>
            <ButtonLink href={links.catering} variant="ghost" icon={Sparkles}>
              Catering: 519-702-8319
            </ButtonLink>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <img src={assets.logo} alt="La Tikka Indian Fusion" />
          <p>Bold Indian flavors reimagined with contemporary flair in Hamilton.</p>
        </div>
        <div>
          <a href={links.instagram} target="_blank" rel="noreferrer">
            <Camera size={18} /> @latikka_hamilton
          </a>
          <a href={links.call}>
            <Phone size={18} /> 905-577-0808
          </a>
          <a href={links.directions} target="_blank" rel="noreferrer">
            <MapPin size={18} /> 339 York Blvd
          </a>
        </div>
      </footer>

      <a className="floating-order" href={links.order} target="_blank" rel="noreferrer">
        <Utensils size={18} />
        <span>Order</span>
      </a>
    </>
  );
}
