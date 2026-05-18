import { Motion } from "./Motion";

const gains = [
  ["Eat Right", "Live Right"],
  ["Better Health", "Better Life"],
  ["Mental Peace", "& Clarity"],
  ["Strong Immunity", "Everyday"],
  ["Energy Today", "Success Tomorrow"],
];

const services = [
  ["Fitness Coaching", "Personalized workout plans for strength, mobility, and sustainable progress."],
  ["Nutrition Guidance", "Healthy meal strategies, grocery rhythms, and simple portion systems."],
  ["Mental Wellness", "Stress and anxiety management through breathwork, reflection, and reset tools."],
  ["Yoga & Meditation", "Mindfulness sessions for calm focus, flexibility, sleep, and emotional balance."],
  ["Lifestyle Coaching", "Daily habit transformation with accountability that fits real life."],
];


const testimonials = [
  ["Maya R.", "I reduced stress and lost 8kg in 3 months!", "Before: exhausted evenings. After: calm energy and consistent routines.", "Kochi"],
  ["Arjun K.", "The plan finally fit my work life, not the other way around.", "Before: skipped meals. After: stronger workouts and better sleep.", "Chennai"],
  ["Elena S.", "My anxiety, sleep, and confidence changed within weeks.", "Before: overwhelmed mornings. After: steady rituals and focus.", "Pune"],
];

const transformations = [
  [
    "Riya M.", // jjj
    "Lost 8kg in 12 weeks",
    "Before: low stamina, irregular meals, and stress snacking.",
    "After: lighter body, consistent workouts, and calmer food choices.",
    "Mumbai"
  ],
  [
    "Nikhil S.",
    "Built strength and lost 6kg",
    "Before: long desk hours and no routine.",
    "After: 4 weekly workouts, improved posture, and better sleep.",
    "Delhi"
  ],
  [
    "Ananya P.",
    "Reduced inches and stress",
    "Before: bloating, anxiety, and poor energy.",
    "After: mindful eating, yoga rhythm, and steady confidence.",
    "Bangalore"
  ],
];

const posts = [
  ["Healthy Diet Tips", "Build a plate that keeps energy steady without strict rules."],
  ["Meditation Guides", "Simple breathwork for beginners who struggle to sit still."],
  ["Mental Health", "How to notice stress early and recover before burnout."],
  ["Fitness Routines", "Low-impact strength sessions for busy weekdays."],
  ["Sleep Improvement", "A night routine that supports deeper rest naturally."],
];

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 10h10M11 6l4 4-4 4" />
    </svg>
  );
}

function LineIcon({ index }: { index: number }) {
  const paths = [
    "M5 6v8M9 6v8M7 14v3M15 5c-4 2-6 5-6 9 5 0 9-4 9-9v12",
    "M10 17S3 12 3 7.5C3 5 5 3 7.5 3c1.5 0 2.4.8 2.5 1.4C10.1 3.8 11 3 12.5 3 15 3 17 5 17 7.5 17 12 10 17 10 17ZM4 10h4l1-3 2 6 1.5-3H16",
    "M10 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 9v4M6 12c-2 1-3 2-4 5h5l3-4 3 4h5c-1-3-2-4-4-5",
    "M10 2l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V5l7-3ZM10 7v8M6 11h8",
    "M3 17h14M5 15v-5M9 15V8M13 15V5M4 9l5-3 4 2 4-5M14 3h3v3",
  ];

  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d={paths[index]} />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <Motion />

      <section className="hero" id="top">
        <nav className="nav" data-reveal>
          <a className="brand" href="#top">
            <svg viewBox="0 0 24 24" className="brandIcon" aria-hidden="true">
              <path d="M12 2C11.5 6 8.5 9 4.5 9.5c4 1 6.5 4 7.5 8.5.5-4.5 3-7.5 7.5-8.5-4-.5-7-3.5-7.5-7.5Z" />
              <path d="M12 8c-.8 2-2 3.2-4 4 2 .8 3.2 2 4 4 .8-2 2-3.2 4-4-2-.8-3.2-2-4-4Z" opacity="0.5" />
            </svg>
            <span>Calmora</span>
          </a>
          <div className="navLinks">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#blog">Blog</a>
          </div>
          <a className="navCta" href="#booking">
            Get Started
            <Arrow />
          </a>
        </nav>

        <div className="heroPhoto" aria-label="Calming meditation by a forest lake" data-float />
        <div className="heroContent">
          <p className="eyebrow" data-reveal>
            Premium mind and body coaching
          </p>
          <h1 data-reveal>Transform Your Mind &amp; Body Naturally</h1>
          <p data-reveal>
            Personal wellness coaching for stress relief, fitness, nutrition &amp; mental balance.
          </p>
          <div className="heroActions" data-reveal>
            <a className="button primary" href="#booking">
              Book Free Consultation
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <section className="gainBand" data-reveal>
        <div className="gainTitle">
          <span />
          <strong>What You Will Gain</strong>
          <span />
        </div>
        <div className="gainGrid">
          {gains.map(([lineOne, lineTwo], index) => (
            <article className="gainItem" key={lineOne}>
              <LineIcon index={index} />
              <h2>
                {lineOne}
                <span>{lineTwo}</span>
              </h2>
            </article>
          ))}
        </div>
      </section>

      <section className="section about" id="about">
        <div className="sectionText" data-reveal>
          <p className="eyebrow">About the coach</p>
          <h2>Helping people create healthier lifestyles through personalized wellness plans.</h2>
          <p>
            My coaching philosophy blends calm structure with practical action. We work with your
            schedule, energy, food preferences, stress patterns, and goals so wellness becomes a
            lifestyle instead of another pressure.
          </p>
          <div className="certs">
            <span>Certified Wellness Coach</span>
            <span>Yoga Alliance 200hr</span>
            <span>Nutrition Strategy Specialist</span>
          </div>
        </div>
        <div className="coachFrame" data-float>
          <div className="coachPhoto" aria-label="Wellness coach portrait" />
          <div className="coachCard">
            <strong>8+ years</strong>
            <span>coaching fitness, nutrition, stress recovery, and mindfulness.</span>
          </div>
        </div>
      </section>

      <section className="section services" id="services">
        <div className="splitHeader" data-reveal>
          <div>
            <p className="eyebrow">Our services</p>
            <h2>Wellness training at your own pace.</h2>
          </div>
          <p>
            Choose support for movement, meals, mental balance, meditation, or the habits that make
            healthy living feel natural.
          </p>
        </div>
        <div className="serviceGrid">
          {services.map(([title, description], index) => (
            <article className="serviceCard" key={title}>
              <LineIcon index={index % gains.length} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>


      <section className="section testimonials">
        <div className="splitHeader" data-reveal>
          <div>
            <p className="eyebrow">Client transformations</p>
            <h2>Stories that build trust.</h2>
          </div>
          <p>Before and after stories show what consistent, personalized support can unlock.</p>
        </div>
        <div className="testimonialGrid">
          {testimonials.map(([name, quote, story, location], index) => (
            <article className="testimonialCard" key={name}>
              <div className={`clientPhoto client${index + 1}`} aria-hidden="true" />
              <span>5/5 star rating</span>
              <blockquote>&ldquo;{quote}&rdquo;</blockquote>
              <p>{story}</p>
              <strong>{name}, {location}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section transformations" id="reviews">
        <div className="splitHeader" data-reveal>
          <div>
            <p className="eyebrow">Before &amp; after results</p>
            <h2>Real progress stories from people who chose consistent coaching.</h2>
          </div>
          <p>
            Browse weight-loss journeys, body confidence wins, and detailed reviews from clients
            who followed personalized wellness plans.
          </p>
        </div>
        <div className="transformationGrid">
          {transformations.map(([name, result, before, after, location], index) => (
            <article className="transformationCard" key={name}>
              <div className="beforeAfter">
                <div className={`progressPhoto beforePhoto progress${index + 1}`}>
                  <span>Before</span>
                </div>
                <div className={`progressPhoto afterPhoto progress${index + 1}`}>
                  <span>After</span>
                </div>
              </div>
              <div className="reviewBody">
                <span>Verified client review</span>
                <h3>{result}</h3>
                <p>{before}</p>
                <p>{after}</p>
                <strong>{name}, {location}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section blog" id="blog">
        <div className="splitHeader" data-reveal>
          <div>
            <p className="eyebrow">Wellness blog</p>
            <h2>SEO-friendly guidance for healthier daily living.</h2>
          </div>
          <p>Fresh articles for diet, meditation, mental health, fitness routines, and sleep.</p>
        </div>
        <div className="blogGrid">
          {posts.map(([title, description]) => (
            <a className="blogCard" href="#booking" key={title}>
              <span>{title}</span>
              <p>{description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="section booking" id="booking">
        <div className="bookingText" data-reveal>
          <p className="eyebrow">Online appointment booking</p>
          <h2>Book your free consultation.</h2>
          <p>
            Choose a calendar date, time slot, Zoom session, and payment preference for premium
            programs after your free clarity call.
          </p>
        </div>
        <form className="bookingForm">
          <label>
            Calendar date
            <input type="date" />
          </label>
          <label>
            Time slot
            <select defaultValue="18:00">
              <option value="07:00">7:00 AM</option>
              <option value="13:00">1:00 PM</option>
              <option value="18:00">6:00 PM</option>
            </select>
          </label>
          <label>
            Zoom integration
            <select defaultValue="Zoom link">
              <option>Zoom link</option>
              <option>Google Meet</option>
              <option>In-person studio</option>
            </select>
          </label>
          <label>
            Payment gateway
            <select defaultValue="Pay after consultation">
              <option>Pay after consultation</option>
              <option>Card payment</option>
              <option>UPI payment</option>
            </select>
          </label>
          <label className="wide">
            Email
            <input type="email" placeholder="you@example.com" />
          </label>
          <button type="button">Confirm Consultation</button>
        </form>
      </section>

      <section className="section contact" id="contact">
        <div className="contactText" data-reveal>
          <p className="eyebrow">Contact &amp; location</p>
          <h2>Start where you are.</h2>
          <p>Use WhatsApp, Instagram, email, or the contact form. The first step can be simple.</p>
          <div className="contactLinks">
            <a href="https://wa.me/919999999999">WhatsApp</a>
            <a href="https://www.instagram.com/">Instagram</a>
            <a href="mailto:hello@calmora.com">Email</a>
          </div>
          <form className="contactForm">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Tell me what you want to improve" />
            <button type="button">Send Message</button>
          </form>
        </div>
        <iframe
          title="Wellness coaching location"
          src="https://www.google.com/maps?q=Kochi%20Kerala&output=embed"
          loading="lazy"
        />
      </section>
    </main>
  );
}
