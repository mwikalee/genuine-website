
import { useRef, useState } from "react";
import "./index.css";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const heroProducts = [
    { image: "/01_teardrop_flag_daycare.png", name: "Teardrop flags", position: "flag", index: "01" },
    { image: "/04_roll_up_banners_pair.png", name: "Roll-up banners", position: "rollup", index: "02" },
    { image: "/06_beach_umbrella_with_base.png", name: "Branded beach umbrella", position: "umbrella", index: "03" },
    { image: "/gb car.png", name: "Branded vehicle", position: "vehicle", index: "04" },
    { image: "/lanyard.png", name: "Custom lanyards", position: "lanyard", index: "05" },
    { image: "/11_power_bank_black.png", name: "Power banks", position: "power-bank", index: "06" },
    { image: "/13_usb_flash_drive.png", name: "USB flash drives", position: "usb", index: "07" },
    { image: "/17_apparel_trio_shirt_jacket_tee.png", name: "Branded apparel", position: "apparel", index: "08" },
    { image: "/03_light_box_menu_frame.png", name: "Lightbox displays", position: "lightbox", index: "09" },
    { image: "/10_thermos_bottle_temp_display.png", name: "Thermos bottles", position: "bottle", index: "10" },
    { image: "/07_branded_cap.png", name: "Branded cap", position: "cap", index: "11" },
  ];
  const heroColumns = [
    heroProducts.slice(0, 3),
    heroProducts.slice(3, 7),
    heroProducts.slice(7, 11),
  ];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {/* Navigation */}
      <header className="navbar">
      <a href="/" className="logo">
  <img src="/GBLogof.jpg" alt="" />
  <span>GENUINE BRANDS<span className="logo-dot">.</span></span>
</a>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsMenuOpen(false);
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav
          className={`nav-links${isMenuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setIsMenuOpen(false);
              menuButtonRef.current?.focus();
            }
          }}
        >
          <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a>
          <a href="#products" onClick={() => setIsMenuOpen(false)}>Our Products</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </nav>

        <a
  href="https://wa.me/254111502020?text=Hello%20Genuine%20Brands%2C%20I%27d%20like%20to%20request%20a%20quote."
  target="_blank"
  rel="noreferrer"
  className="nav-cta"
>
  Get a Quote <span>↗</span>
</a>
      </header>

      <main id="main-content">
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true"></span>
            CORPORATE GIFTS & BRANDING
          </div>

          <h1>
            Turn your brand
            <br />
            <span>into an experience.</span>
          </h1>

          <p className="hero-description">
            Genuine Brands designs and supplies custom apparel, corporate gifts,
            event branding and promotional products that make your business
            visible wherever people work, meet and celebrate.
          </p>

          <div className="hero-actions">
            <a href="#products" className="primary-button">
              Explore Our Products <span>→</span>
            </a>

            <a
  href="https://wa.me/254111502020?text=Hello%20Genuine%20Brands%2C%20I%27d%20like%20to%20make%20an%20enquiry."
  target="_blank"
  rel="noreferrer"
  className="secondary-button"
>
  Talk to Our Team
</a>
          </div>

          <div className="hero-note">
            <span className="note-dot" aria-hidden="true"></span>
            Give your brand something worth remembering.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-background"></div>
          <div className="hero-film-gallery" aria-label="Featured branded products">
            {heroColumns.map((column, columnIndex) => (
              <div
                className={`hero-film-strip hero-film-strip--${columnIndex + 1}`}
                key={columnIndex}
              >
                <div className="hero-film-track">
                  {[...column, ...column].map((product, index) => (
                    <figure
                      className="hero-film-frame"
                      key={`${product.image}-${index}`}
                    >
                      <img src={product.image} alt={product.name} />
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom information strip */}
      <section className="intro-strip">
        <p>FROM YOUR IDEA TO YOUR BRAND.</p>
        <span>Branded apparel</span>
        <span>Corporate gifts</span>
        <span>Events & promotions</span>
      </section>

      
      {/* About Section */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-label">GET TO KNOW US</span>
          <h2>
            More than products.
            <br />
            <span>We create brand experiences.</span>
          </h2>
        </div>

        <div className="about-content">
          <p>
            From branded workwear and everyday giveaways to tents, banners,
            drinkware and executive gifts, we help your brand show up
            consistently, professionally and memorably.
          </p>

          <a href="#contact" className="text-link">
            Let's work together <span>↗</span>
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="products-heading">
          <div>
            <span className="section-label">MADE TO REPRESENT YOUR BRAND</span>
            <h2>Products that make<br />an impression.</h2>
          </div>

          <p>
            We source, customise and deliver promotional products for teams,
            events, campaigns and corporate gifting.
          </p>
        </div>

        <div className="product-grid">
          <article className="product-card">
            <div className="product-image">
              <img
  src="/GD Pen.jpg"
  alt="Genuine Brands branded pen"
/>
              <span className="product-number" aria-hidden="true">01</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Branded Stationery</h3>
                <p>Notebooks, pens and diaries</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="product-card">
            <div className="product-image">
              <img
  src="/GD Water Bottle.jpg"
  alt="Genuine Brands branded water bottle"
/>
              <span className="product-number" aria-hidden="true">02</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Drinkware</h3>
                <p>Bottles, mugs and tumblers</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="product-card">
            <div className="product-image">
             <img
  src="/GD Shopping Bag.jpg"
  alt="Genuine Brands branded shopping bag"
/>
              <span className="product-number" aria-hidden="true">03</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Branded Bags</h3>
                <p>Shopping bags and backpacks</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="product-card">
            <div className="product-image">
             <img
  src="/GD Cups.jpg"
  alt="Genuine Brands branded cups"
/>
              <span className="product-number" aria-hidden="true">04</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Corporate Gifts</h3>
                <p>Thoughtful gifts for every occasion</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="product-card">
            <div className="product-image">
              <img
                src="/tent.jpeg"
                alt="Branded promotional tent"
              />
              <span className="product-number" aria-hidden="true">05</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Branded Tents</h3>
                <p>Outdoor tents for events and activations</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="product-card">
            <div className="product-image">
              <img
                src="/Banner 1.jpeg"
                alt="Branded promotional banner"
              />
              <span className="product-number" aria-hidden="true">06</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Promotional Banners</h3>
                <p>Roll-ups and branded event banners</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>

          <article className="product-card">
            <div className="product-image">
              <img
                src="/overalls.jpg"
                alt="Genuine Brands branded overalls"
              />
              <span className="product-number" aria-hidden="true">07</span>
            </div>
            <div className="product-info">
              <div>
                <h3>Branded Overalls</h3>
                <p>Workwear customised for your team</p>
              </div>
              <span className="product-arrow" aria-hidden="true">↗</span>
            </div>
          </article>
        </div>

        <div className="products-bottom">
          <p>Looking for something specific?</p>
          <a href="#contact" className="text-link">
            Ask us about it <span>↗</span>
          </a>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" aria-labelledby="testimonials-heading">
        <div className="testimonials-heading">
          <div>
            <span className="section-label">CLIENT RESULTS</span>
            <h2 id="testimonials-heading">Brands we’ve helped<br />make an impression.</h2>
          </div>
          <p>
            A selection of real branding projects across apparel,
            outdoor materials, drinkware and corporate merchandise.
          </p>
        </div>

        <div className="testimonial-grid">
          <article className="testimonial-card">
            <img src="/gba2.jpg" alt="GBA branded apparel and merchandise" />
            <div>
              <h3> Customised shopping bags </h3>
              <p>Coordinated branded apparel</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/SUCCESS Blue Caps.jpg" alt="SUCCESS branded blue caps" />
            <div>
              <h3>SUCCESS Caps</h3>
              <p>Custom team headwear</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/SUCCESS Blue Umbrella.jpg" alt="SUCCESS branded blue umbrella" />
            <div>
              <h3>SUCCESS Umbrella</h3>
              <p>Weather-ready brand visibility</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/SUCCESS Hoods.jpg" alt="SUCCESS branded hoodies" />
            <div>
              <h3>SUCCESS Hoods</h3>
              <p>Warm branded corporate wear</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/Branded Water.jpg" alt="Custom branded bottled water" />
            <div>
              <h3>Branded Water</h3>
              <p>Custom bottled water for events</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/Tees1.jfif" alt="Branded team t-shirts" />
            <div>
              <h3>Branded Tees</h3>
              <p>Custom team apparel and merchandise</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/Branding 2.jpg" alt="Custom branded corporate merchandise collection" />
            <div>
              <h3>Brand Merchandise</h3>
              <p>Customised products for a complete brand experience</p>
            </div>
          </article>

          <article className="testimonial-card">
            <img src="/Flask1.jpg" alt="Custom branded insulated flask" />
            <div>
              <h3>Branded Flask</h3>
              <p>Premium drinkware for corporate gifting</p>
            </div>
          </article>
        </div>
      </section>

      {/* Why Choose Genuine Brands */}
      <section className="why-section">
        <div className="why-heading">
          <span className="section-label">THE GENUINE BRANDS DIFFERENCE</span>
          <h2>
            Your brand deserves
            <br />
            to be <span>remembered.</span>
          </h2>
          <p>
            We combine useful products, consistent branding and quality
            execution so every item represents your business professionally.
          </p>
        </div>

        <div className="benefits-grid">
          <article className="benefit-card">
            <span className="benefit-icon" aria-hidden="true">✳</span>
            <span className="benefit-number" aria-hidden="true">01</span>
            <h3>Brand Visibility</h3>
            <p>
              Keep your business in the right hands and the right spaces
              with products designed for lasting brand exposure.
            </p>
          </article>

          <article className="benefit-card">
            <span className="benefit-icon" aria-hidden="true">◇</span>
            <span className="benefit-number" aria-hidden="true">02</span>
            <h3>Personalised Touch</h3>
            <p>
              Every colour, logo placement and product choice is tailored
              to communicate your brand with clarity.
            </p>
          </article>

          <article className="benefit-card">
            <span className="benefit-icon" aria-hidden="true">↗</span>
            <span className="benefit-number" aria-hidden="true">03</span>
            <h3>Memorable Gifting</h3>
            <p>
              Strengthen staff, client and event experiences with practical,
              thoughtful gifts that carry real brand value.
            </p>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section className="process-section">
        <div className="process-heading">
          <span className="section-label">SIMPLE FROM START TO FINISH</span>
          <h2>Getting started is easy.</h2>
          <p>
            From your first enquiry to choosing your products,
            we'll help you take the next step.
          </p>
        </div>

        <div className="process-grid">
          <article className="process-step">
            <span>01</span>
            <h3>Tell Us What You Need</h3>
            <p>
              Share your ideas, requirements and the products
              you're interested in.
            </p>
          </article>

          <article className="process-step">
            <span>02</span>
            <h3>Explore Your Options</h3>
            <p>
              Discuss suitable promotional products and
              branding options with our team.
            </p>
          </article>

          <article className="process-step">
            <span>03</span>
            <h3>Make Your Enquiry</h3>
            <p>
              Get a quotation based on your requirements and take the next step towards bringing your branded products to life
            </p>
          </article>
        </div>
      </section>

      {/* Contact Call to Action */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <span className="section-label">LET'S MAKE IT WITH GENUINE BRANDS</span>
          <h2>
            Ready to make
            <br />
            your brand <span>stand out?</span>
          </h2>
          <p>
            Tell us what you have in mind. Let's find the right
            promotional products for your brand.
          </p>

          <div className="contact-actions">
            <a href="tel:0111502020" className="contact-button">
              Call Us: 0111 502 020 <span>↗</span>
            </a>

            <a
              href="https://genuine.co.ke"
              target="_blank"
              rel="noreferrer"
              className="contact-secondary"
            >
              Visit genuine.co.ke
            </a>
          </div>
        </div>

        <div className="contact-decoration" aria-hidden="true">
          <span>G</span>
          <div className="decoration-dot"></div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="logo">
              GENUINE BRANDS<span>.</span>
            </a>
            <p>
              Promotional products and corporate gifts
              that keep your brand remembered.
            </p>
          </div>

          <div className="footer-column">
            <h2>Explore</h2>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#products">Our Products</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-column">
            <h2>Get in Touch</h2>
            <a href="tel:0111502020">0111 502 020</a>
            <a href="https://genuine.co.ke" target="_blank" rel="noreferrer">
              genuine.co.ke
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Genuine Brands. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

    </>
  );
}

export default App;
