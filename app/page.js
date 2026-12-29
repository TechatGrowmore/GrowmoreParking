import Link from 'next/link'
import Image from 'next/image'
import {
  FiUsers,
  FiTrendingUp,
  FiShield,
  FiClock,
  FiAward,
  FiArrowRight,
  FiArrowUpRight,
  FiStar,
  FiPhone,
  FiLayers,
  FiCheckCircle,
  FiBriefcase,
  FiShoppingBag,
  FiCalendar,
} from 'react-icons/fi'
import { FaWhatsapp, FaQuoteLeft } from 'react-icons/fa'
import LocalBusinessSchema from '@/components/LocalBusinessSchema'
import FAQSchema from '@/components/FAQSchema'
import ClientsSlider from '@/components/ClientsSlider'
import Reveal from '@/components/Reveal'
import SmoothScrollProvider from '@/components/home/SmoothScrollProvider'
import HeroSection from '@/components/home/HeroSection'
import ValetScrollytelling from '@/components/home/ValetScrollytelling'
import RevealGroup from '@/components/home/RevealGroup'

export const metadata = {
  title:
    'Valet Parking Services Mumbai, Navi Mumbai, Thane | Growmore Parking',
  description:
    'Best valet parking services in Mumbai, Navi Mumbai, Thane, Pune & Bandra. Professional parking attendants for corporates, malls, events, hotels & residential complexes. Stack parking & event valet specialists. 24/7 service available.',
  keywords:
    'valet parking Mumbai, valet parking Navi Mumbai, valet parking Thane, valet parking Kalyan, valet parking Bandra, valet parking Pune, valet parking Hinjewadi, valet parking Koregaon Park, valet parking BKC, valet parking Lower Parel, valet parking Juhu, valet parking Andheri, valet parking Goregaon, valet parking near me, parking services Mumbai, parking management company Mumbai, parking management company India, best valet parking Mumbai, best valet parking company Maharashtra, 24/7 valet parking, professional valet parking services India, corporate valet parking Mumbai, event valet parking Mumbai, wedding valet parking, sangeet valet parking, reception valet parking, stack parking Mumbai, stack parking system India, mechanical parking system, automated parking system, car stackers Mumbai, professional valet attendants, uniformed valet attendants, hotel valet parking Mumbai, 5-star hotel valet parking, mall valet parking Mumbai, residential valet parking, society parking management, managed parking services, parking outsourcing services, luxury valet parking, VIP valet parking, valet parking contractor Mumbai, parking management Maharashtra',
  alternates: {
    canonical: 'https://growmoreparking.com',
  },
}

const TEAM_STANDARDS = [
  'Formal uniform on every shift',
  'Background-verified drivers',
  'Hospitality-trained staff',
  'Insured & supervised 24/7',
]

const PILLARS = [
  {
    icon: FiShield,
    title: 'Enhanced Security',
    description: 'Verified valet drivers, insurance coverage, and clear key-custody logs.',
  },
  {
    icon: FiClock,
    title: '24/7 Operations',
    description: 'Round-the-clock shifts with dedicated supervisors.',
  },
  {
    icon: FiTrendingUp,
    title: 'Space Efficiency',
    description: 'Faster flow and higher basement bay capacity.',
  },
  {
    icon: FiUsers,
    title: 'Trained Team',
    description: 'Experienced with sedans, SUVs, and peak-hour volumes.',
  },
  {
    icon: FiAward,
    title: 'Proven Reliability',
    description: 'Trusted by leading corporates, hotels, and showrooms.',
  },
  {
    icon: FiLayers,
    title: 'Custom Setup',
    description: 'Tailored staffing, signage, and barrier workflows.',
  },
]

// ── Sections below "Our Solutions" follow the GrowmoreParking3 design ──

const WHATSAPP_QUOTE =
  'https://wa.me/919321855377?text=Hello%20Growmore%20Parking%2C%20I%20would%20like%20to%20inquire%20about%20your%20professional%20valet%20parking%20services.%20Please%20provide%20more%20information.'
const WHATSAPP_DEMO =
  'https://wa.me/919321855377?text=Hi%20Growmore%20Parking%2C%20I%20am%20interested%20in%20a%20demo%20of%20your%20Smart%20Valet%20App.%20Please%20schedule%20a%20demo%20for%20me.'

const SOLUTIONS = [
  {
    icon: FiBriefcase,
    title: 'Corporate & Office Complexes',
    description: 'Smooth employee and visitor parking for business centres, IT parks and corporate offices.',
    features: ['Employee Parking', 'Visitor Management', 'Reserved Slots', 'Quick Service'],
  },
  {
    icon: FiShoppingBag,
    title: 'Malls & Commercial Spaces',
    description: 'Premium valet for shopping malls, restaurants and commercial establishments.',
    features: ['Peak Hour Management', 'Customer Satisfaction', 'Brand Enhancement', 'Professional Staff'],
  },
  {
    icon: FiCalendar,
    title: 'Events & Hospitality',
    description: 'Hotels, banquets, weddings and launches, handled by trained, uniformed attendants.',
    features: ['Event Coordination', 'VIP Services', 'Flexible Staffing', 'Instant Setup'],
  },
]

const GALLERY = [
  { src: '/Valet/5.webp', alt: 'Professional valet parking attendants in uniform providing excellent customer service', title: 'Professional Valet Attendants', big: true },
  { src: '/Valet/image1.webp', alt: 'Organized two-wheeler parking slots with clear markings', title: 'Pay and Park Management' },
  { src: '/Valet/4.webp', alt: 'Overview of professional valet parking facility with organized car parking', title: 'Parking Lot Marking' },
  { src: '/Valet/3.webp', alt: 'Well-marked bike parking slots in organized rows', title: 'Stack Parking Operators' },
  { src: '/Valet/1.webp', alt: 'Valet parking sign with organized parking slot numbering system', title: 'Smart Parking Organization' },
]

const STATS = [
  { value: '99.9%', label: 'Uptime' },
  { value: '10000+', label: 'Vehicles every day' },
  { value: '30%', label: 'Cost reduction' },
  { value: '100%', label: 'Client satisfaction' },
]

const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    position: 'Facility Manager, Tech Corp',
    content: 'Growmore Parking Solutions transformed our corporate parking completely. The automated systems and professional staff have significantly improved our operations.',
  },
  {
    name: 'Sneha Desai',
    position: 'Event Organiser, Corporate Events',
    content: 'The valet team was professional, well-uniformed, and handled 100+ cars at our corporate event without a single issue. Our guests and delegates were thoroughly impressed!',
  },
  {
    name: 'Amit Patel',
    position: 'Society President',
    content: 'The best decision we made for our residential complex. Security has improved and parking management is now completely hassle-free.',
  },
]

const EXPLORE = [
  { title: 'Our Services', desc: 'Valet solutions for corporates, events, malls, hotels and residential complexes.', href: '/services' },
  { title: 'Boom Barriers', desc: 'Automatic barriers with RFID, ANPR & FASTag, installed across Mumbai & Pune.', href: '/boom-barriers' },
  { title: 'Smart Valet App', desc: 'Paperless QR tickets, advance car requests and live driver tracking.', href: '/smart-valet' },
  { title: 'Valet Parking in Mumbai', desc: 'Dedicated valet services across Mumbai and Bandra West, 24/7.', href: '/valet-parking-mumbai' },
  { title: 'Valet Parking in Pune', desc: 'Hinjewadi, Baner, Koregaon Park, Viman Nagar and more.', href: '/valet-parking-pune' },
  { title: 'About Us', desc: 'Our mission, values and the team behind Growmore Parking.', href: '/about' },
]

function Eyebrow({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${dark ? 'bg-white/10 text-primary-300 ring-1 ring-white/15' : 'bg-primary-50 text-primary-700 ring-1 ring-primary-100'
        }`}
    >
      {children}
    </span>
  )
}

export default function Home() {
  return (
    <SmoothScrollProvider>
      <LocalBusinessSchema />
      <FAQSchema />

      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Pinned Corporate Valet Scrollytelling + 3D Route */}
      <ValetScrollytelling />

      {/* 3. Authentic Team Spotlight */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <RevealGroup className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-gray-200 shadow-xl">
                <Image
                  src="/valet-journey/image.png"
                  alt="Growmore Parking Solutions uniformed valet team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="eyebrow-label">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-600" />
                Our Team
              </span>
              <h2 className="heading-2 mt-3">
                Sharp uniforms. Calm discipline.
              </h2>
              <p className="mt-4 text-base text-gray-600 max-w-md leading-relaxed">
                Your entrance shapes the first impression. Our valet team
                represents your building with professionalism and care on every shift.
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {TEAM_STANDARDS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-gray-800"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-600 shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-5">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-obsidian-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                >
                  About Us <FiArrowRight size={15} />
                </Link>
                <Link
                  href="/valet-parking-mumbai"
                  className="text-sm font-semibold text-primary-700 hover:text-primary-800 inline-flex items-center gap-1"
                >
                  Mumbai Ops <FiArrowRight size={14} />
                </Link>
              </div>
            </div>
          </RevealGroup>
        </div>
      </section>


      {/* ───────────── Solutions ───────────── */}
      <section className="section-padding bg-[#f6f9f7]">
        <div className="container-custom">
          <Reveal className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Our Solutions</Eyebrow>
              <h2 className="heading-2 mt-4">Parking solutions for every venue</h2>
              <p className="mt-4 text-lg text-gray-600">
                End-to-end parking management, from professional valet staff to automated boom barriers and real-time smart dashboards.
              </p>
            </div>
            <Link href="/services" className="group inline-flex shrink-0 items-center gap-2 font-semibold text-primary-700">
              View all services <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {SOLUTIONS.map(({ icon: Icon, title, description, features }, i) => (
              <Reveal
                key={title}
                delay={i * 90}
                className="group flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(21,128,61,0.35)]"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-600/30">
                    <Icon size={22} />
                  </div>
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">Available now</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold text-gray-900">{title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{description}</p>
                <ul className="mt-6 space-y-2.5 border-t border-gray-100 pt-6">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <FiCheckCircle className="shrink-0 text-primary-600" /> {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white md:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
              <span className="relative rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">New</span>
              <h3 className="relative mt-5 font-display text-3xl font-bold">Boom Barriers</h3>
              <p className="relative mt-3 max-w-md leading-relaxed text-white/80">
                Automatic boom barrier systems with RFID, ANPR, FASTag &amp; QR-code integration, backed by a 1-year warranty.
              </p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {['RFID & ANPR Ready', 'Safety Sensors', '1-Year Warranty'].map((f) => (
                  <span key={f} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20">{f}</span>
                ))}
              </div>
              <Link href="/boom-barriers" className="group relative mt-8 inline-flex items-center gap-2 font-semibold">
                Explore boom barriers <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Reveal>

            <Reveal delay={90} className="relative overflow-hidden rounded-3xl bg-[#04210f] p-8 text-white md:p-10">
              <div className="absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-primary-500/25 blur-3xl" />
              <span className="relative rounded-full bg-primary-500/20 px-3 py-1 text-xs font-semibold text-primary-300">New</span>
              <h3 className="relative mt-5 font-display text-3xl font-bold">Smart Valet App</h3>
              <p className="relative mt-3 max-w-md leading-relaxed text-white/75">
                Paperless QR ticketing, advance car requests and real-time driver tracking. Guests request their car from their table.
              </p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {['QR Code Tickets', 'Live Dashboard', 'Zero Queue at Desk'].map((f) => (
                  <span key={f} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15">{f}</span>
                ))}
              </div>
              <div className="relative mt-8 flex flex-wrap items-center gap-5">
                <Link href="/smart-valet" className="group inline-flex items-center gap-2 font-semibold">
                  Learn more <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={WHATSAPP_DEMO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-5 py-2.5 text-sm font-semibold text-[#04210f] transition-colors hover:bg-primary-400"
                >
                  <FaWhatsapp size={16} /> Request demo
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────── Why Growmore (GrowmoreParking3 card style) ───────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <Eyebrow>Why Growmore</Eyebrow>
            <h2 className="heading-2 mt-4">Built for dependable daily flow</h2>
            <p className="mt-4 text-lg text-gray-600">
              Professional service, trained people and the right technology at every site we run.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map(({ icon: Icon, title, description }, i) => (
              <Reveal
                key={title}
                delay={(i % 3) * 90}
                className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-gray-50/60 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgba(21,128,61,0.35)]"
              >
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary-100 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white text-primary-600 shadow-sm ring-1 ring-gray-100 transition-colors duration-500 group-hover:bg-primary-600 group-hover:text-white">
                  <Icon size={26} />
                </div>
                <h3 className="relative mt-6 font-display text-xl font-bold text-gray-900">{title}</h3>
                <p className="relative mt-2 leading-relaxed text-gray-600">{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── In action: photo bento ───────────── */}
      <section className="section-padding bg-white pt-0 md:pt-0">
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow>On the ground</Eyebrow>
            <h2 className="heading-2 mt-4">Our Valet Parking in Action</h2>
            <p className="mt-4 text-lg text-gray-600">Organized, efficient and safe, at every site we run.</p>
          </Reveal>
          <div className="grid auto-rows-[220px] gap-4 md:auto-rows-[240px] md:grid-cols-4">
            {GALLERY.map((g, i) => (
              <Reveal
                key={g.src}
                delay={(i % 3) * 80}
                className={`group relative overflow-hidden rounded-3xl ${g.big ? 'md:col-span-2 md:row-span-2' : ''}`}
              >
                <Image src={g.src} alt={g.alt} fill sizes={g.big ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 100vw'} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent" />
                <h3 className={`absolute bottom-0 left-0 p-5 font-display font-bold text-white ${g.big ? 'text-2xl md:p-8 md:text-3xl' : 'text-lg'}`}>
                  {g.title}
                </h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Stats band ───────────── */}
      <section className="bg-white pb-20 md:pb-28">
        <div className="container-custom">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-primary-600 via-primary-600 to-emerald-600 px-8 py-12 text-white md:px-14">
            <div className="bg-grid-dark absolute inset-0 opacity-60" />
            <dl className="relative grid grid-cols-2 gap-y-10 md:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center md:border-l md:border-white/20 md:first:border-l-0">
                  <dt className="font-display text-4xl font-extrabold md:text-5xl">{s.value}</dt>
                  <dd className="mt-2 text-sm font-medium text-white/80">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ───────────── Clients ───────────── */}
      <ClientsSlider />

      {/* ───────────── Testimonials ───────────── */}
      <section className="section-padding bg-[#f6f9f7]">
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow>Testimonials</Eyebrow>
            <h2 className="heading-2 mt-4">What Our Clients Say</h2>
            <p className="mt-4 text-lg text-gray-600">Trusted by industry leaders across sectors.</p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} as="figure" className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
                <div className="flex items-center justify-between">
                  <FaQuoteLeft className="text-primary-200" size={32} />
                  <div className="flex gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => <FiStar key={s} className="fill-current text-amber-400" size={16} />)}
                  </div>
                </div>
                <blockquote className="mt-6 flex-1 leading-relaxed text-gray-700">“{t.content}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-gray-100 pt-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-primary-600 font-display text-sm font-bold text-white">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <span>
                    <span className="block font-semibold text-gray-900">{t.name}</span>
                    <span className="block text-sm text-gray-500">{t.position}</span>
                  </span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Explore ───────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="heading-2">Explore Growmore Parking</h2>
            <p className="mt-4 text-lg text-gray-600">Our services, our story and how to get in touch.</p>
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-3xl bg-gray-100 ring-1 ring-gray-100 sm:grid-cols-2 lg:grid-cols-3">
            {EXPLORE.map((item) => (
              <Link key={item.href} href={item.href} className="group flex items-start justify-between gap-6 bg-white p-7 transition-colors hover:bg-primary-50/60">
                <span>
                  <span className="block font-display text-lg font-bold text-gray-900 transition-colors group-hover:text-primary-700">{item.title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-gray-600">{item.desc}</span>
                </span>
                <FiArrowUpRight className="mt-1 shrink-0 text-gray-400 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-600" size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Call to action ───────────── */}
      <section className="bg-white pb-20 md:pb-28">
        <div className="container-custom">
          <Reveal className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#04210f] px-8 py-16 text-center text-white md:px-16 md:py-20">
            <div className="bg-grid-dark absolute inset-0 -z-10" />
            <div className="absolute left-1/2 top-0 -z-10 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/40 blur-[100px]" />
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Ready for professional valet parking?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
              Get a free consultation and see how our valet and smart parking services can lift your customer experience. We reply within 24 hours.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 font-semibold text-[#04210f] transition-all hover:-translate-y-0.5 hover:bg-primary-400">
                Request quote <FiArrowRight />
              </Link>
              <a href={WHATSAPP_QUOTE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-white/10">
                <FaWhatsapp size={20} /> WhatsApp us
              </a>
              <a href="tel:+919321855377" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-white/10">
                <FiPhone /> Call now
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </SmoothScrollProvider>
  )
}
