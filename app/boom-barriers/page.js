import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import {
  FiCheckCircle, FiShield, FiZap, FiSettings, FiWifi, FiClock, FiArrowRight, FiArrowDown, FiPhone,
  FiCamera, FiCreditCard, FiSmartphone, FiUser, FiBriefcase, FiHome, FiShoppingBag, FiPlusSquare,
  FiTruck, FiNavigation,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { MdOutlineQrCode2, MdOutlineToll } from 'react-icons/md'
import Reveal from '@/components/Reveal'
import SafeImage from '@/components/SafeImage'
import BarrierScrollytelling from '@/components/boom-barrier/BarrierScrollytelling'
import BarrierLogsDashboard from '@/components/boom-barrier/BarrierLogsDashboard'
import { FRAMES } from '@/components/boom-barrier/journeyFrames'

// Journey steps whose photo has been generated (public/boom-barrier/journey). Missing steps are skipped.
function availableJourneyFrames() {
  return FRAMES.filter((f) => fs.existsSync(path.join(process.cwd(), 'public', f.image))).map((f) => f.key)
}

export const metadata = {
  title: 'Boom Barriers – Automatic Gate Systems | Growmore Parking',
  description:
    'Growmore Parking supplies and installs automatic boom barrier systems with ANPR, RFID, FASTag and QR access for residential societies, corporate offices, malls, hospitals & toll plazas across Mumbai, Pune & Maharashtra, with entry/exit logs and reporting.',
  keywords:
    'boom barrier Mumbai, automatic boom barrier, RFID boom gate, ANPR boom barrier, number plate recognition gate, parking boom barrier, boom barrier installation Maharashtra, access control barrier, vehicle entry gate, entry exit log system, Growmore Parking boom barrier',
  alternates: {
    canonical: 'https://growmoreparking.com/boom-barriers',
  },
}

const WHATSAPP =
  'https://wa.me/919321855377?text=Hi%20Growmore%20Parking!%20I%27m%20interested%20in%20your%20Boom%20Barrier%20systems.%20Please%20share%20details.'

const HERO_STATS = [
  { value: '1.5 s', label: 'Opening speed' },
  { value: 'IP54', label: 'Weatherproof' },
  { value: '100%', label: 'Duty cycle' },
  { value: '1 yr', label: 'On-site warranty' },
]

const FEATURES = [
  { icon: FiZap, title: 'Fast Operation', desc: 'Arm opens in as little as 1.5 seconds, keeping traffic moving at peak hours.' },
  { icon: FiShield, title: 'Vehicle Safety Sensors', desc: 'IR and loop sensors stop the arm from closing on a vehicle or person underneath.' },
  { icon: FiWifi, title: 'Smart Access Control', desc: 'Works with ANPR cameras, RFID, FASTag, QR codes, mobile apps and biometrics.' },
  { icon: FiSettings, title: 'Durable Build', desc: 'IP54-rated aluminium and steel housing for rain, dust and heavy daily traffic.' },
  { icon: FiClock, title: '24/7 Reliability', desc: 'Continuous-duty motors suited to malls, hospitals and toll plazas.' },
  { icon: FiCheckCircle, title: 'Digital Entry & Exit Logs', desc: 'Every movement is recorded with plate, time and gate, ready for reports.' },
]

const ACCESS_METHODS = [
  { icon: FiCamera, title: 'ANPR', desc: 'Number plate recognition. No card or tag needed.' },
  { icon: FiCreditCard, title: 'RFID', desc: 'Windscreen tags or cards for residents and staff.' },
  { icon: MdOutlineToll, title: 'FASTag', desc: 'Toll-grade reading for high-volume lanes.' },
  { icon: MdOutlineQrCode2, title: 'QR pass', desc: 'One-time visitor passes shared by WhatsApp or SMS.' },
  { icon: FiSmartphone, title: 'Mobile app', desc: 'Open the gate from an authorised phone.' },
  { icon: FiUser, title: 'Biometric', desc: 'Face or fingerprint for restricted zones.' },
]

const SPECS = [
  { label: 'Boom arm length', value: '3 m – 8 m (customisable)' },
  { label: 'Opening speed', value: '1.5 s – 6 s' },
  { label: 'Motor type', value: 'DC brushless / electromechanical' },
  { label: 'Power supply', value: '220 V AC or 24 V DC' },
  { label: 'Protection grade', value: 'IP54 / IP55' },
  { label: 'Operating temperature', value: '-20 °C to +70 °C' },
  { label: 'Duty cycle', value: 'Up to 100% (continuous)' },
  { label: 'Arm types', value: 'Straight · Folding · Telescopic' },
  { label: 'Integration', value: 'ANPR, RFID, QR, FASTag, biometric' },
  { label: 'Warranty', value: '1 year on-site support' },
]

const APPLICATIONS = [
  { icon: FiBriefcase, title: 'Corporate & IT Parks', desc: 'Employee and visitor entry with ANPR, RFID or app-based access.' },
  { icon: FiHome, title: 'Residential Societies', desc: 'Secure gated access for residents, with visitor management.' },
  { icon: FiShoppingBag, title: 'Malls & Commercial Complexes', desc: 'High-volume lanes with FASTag and QR-code payment on exit.' },
  { icon: FiPlusSquare, title: 'Hospitals & Hotels', desc: 'Priority lanes for ambulances and smooth guest arrivals.' },
  { icon: FiTruck, title: 'Industrial Facilities', desc: 'Heavy-duty barriers for freight and logistics zones.' },
  { icon: FiNavigation, title: 'Toll Plazas', desc: 'FASTag-compatible systems for road toll management.' },
]

const ARMS = [
  {
    type: 'Straight Boom Arm',
    desc: 'Standard arm for open-air entrances and driveways, in lengths from 3 m to 8 m.',
    best: 'Surface parking, toll booths, open sites',
    path: 'M8 40 H72',
  },
  {
    type: 'Folding Boom Arm',
    desc: 'Arm folds upward partway, for basements and car parks with low ceilings.',
    best: 'Underground parking, low-ceiling garages',
    path: 'M8 40 H40 L58 20',
  },
  {
    type: 'Telescopic Boom Arm',
    desc: 'Extendable arm that spans wider lanes without a fixed-length commitment.',
    best: 'Wide lanes, custom site requirements',
    path: 'M8 40 H44 M44 36 V44 M48 40 H72',
  },
]

function Eyebrow({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
        dark ? 'bg-white/10 text-primary-300 ring-1 ring-white/15' : 'bg-primary-50 text-primary-700 ring-1 ring-primary-100'
      }`}
    >
      {children}
    </span>
  )
}

export default function BoomBarriersPage() {
  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate flex min-h-[max(560px,calc(100svh-88px))] items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#0f3a22_0%,#04210f_55%,#0b0f0d_100%)]">
        <div className="absolute inset-0 -z-10">
          <SafeImage
            src="/boom-barrier/journey/hero.webp"
            alt="Corporate campus entry and exit lanes with automatic boom barriers and ANPR cameras"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_45%]"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(100deg, rgba(11,15,13,0.9) 0%, rgba(11,15,13,0.6) 45%, rgba(11,15,13,0.15) 100%)' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(11,15,13,0.2) 0%, rgba(11,15,13,0.05) 55%, rgba(11,15,13,0.92) 100%)' }}
          />
        </div>

        <div className="container-custom relative w-full pb-12 pt-24 md:pb-14">
          <div className="max-w-2xl fade-in-up">
            <Eyebrow dark>Boom barriers & access control</Eyebrow>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-white sm:text-5xl lg:text-[62px]">
              Every vehicle,
              <span className="block text-primary-400">verified at the gate.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-200/90 sm:text-lg">
              Automatic boom barriers with ANPR, RFID, FASTag and QR access, supplied, installed and maintained across Mumbai, Pune and Maharashtra.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#barrier-journey"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-500"
              >
                See How It Works <FiArrowDown size={15} className="transition-transform group-hover:translate-y-0.5" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/15"
              >
                Get a Free Quote <FiArrowRight size={15} />
              </Link>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 md:grid-cols-4">
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-bold text-white sm:text-3xl">{s.value}</dt>
                <dd className="mt-0.5 text-[11px] uppercase tracking-[0.12em] text-gray-300/80">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────────── Entry → exit journey ───────────── */}
      <BarrierScrollytelling available={availableJourneyFrames()} />

      {/* ───────────── Logs dashboard ───────────── */}
      <BarrierLogsDashboard />

      {/* ───────────── Features ───────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <Reveal className="mx-auto mb-16 max-w-3xl text-center">
            <Eyebrow>Why Growmore</Eyebrow>
            <h2 className="heading-2 mt-4">Built for performance and reliability</h2>
            <p className="mt-4 text-lg text-gray-600">
              Barriers from certified manufacturers, installed and serviced by our own trained engineers.
            </p>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, desc }, i) => (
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
                <p className="relative mt-2 leading-relaxed text-gray-600">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Access methods ───────────── */}
      <section className="section-padding bg-[#f6f9f7]">
        <div className="container-custom">
          <Reveal className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Eyebrow>Access methods</Eyebrow>
              <h2 className="heading-2 mt-4">One barrier, any way in</h2>
              <p className="mt-4 text-lg text-gray-600">
                Combine methods per lane: ANPR for staff, QR passes for visitors, FASTag for high-volume exits.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ACCESS_METHODS.map(({ icon: Icon, title, desc }, i) => (
              <Reveal
                key={title}
                delay={(i % 3) * 80}
                className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(21,128,61,0.35)]"
              >
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-600/30">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-gray-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Specifications ───────────── */}
      <section className="section-padding bg-white">
        <div className="container-custom grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <Eyebrow>Specifications</Eyebrow>
            <h2 className="heading-2 mt-4">Technical details</h2>
            <p className="mt-4 text-lg text-gray-600">
              Specifications vary by model and site. Our engineers assess your entrance and recommend the right configuration.
            </p>
            <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 font-semibold text-primary-700">
              Book a site assessment <FiArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={90} className="overflow-hidden rounded-3xl ring-1 ring-gray-100 lg:col-span-8">
            <dl className="divide-y divide-gray-100">
              {SPECS.map((s, i) => (
                <div key={s.label} className={`grid gap-1 px-6 py-4 sm:grid-cols-5 sm:gap-6 md:px-8 ${i % 2 === 0 ? 'bg-gray-50/70' : 'bg-white'}`}>
                  <dt className="font-semibold text-gray-900 sm:col-span-2">{s.label}</dt>
                  <dd className="text-gray-600 sm:col-span-3">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <p className="container-custom mt-6 text-sm text-gray-400">
          * All specifications are subject to site assessment. Custom configurations available on request.
        </p>
      </section>

      {/* ───────────── Applications ───────────── */}
      <section className="relative isolate overflow-hidden bg-[#04210f] py-20 text-white md:py-28">
        <div className="bg-grid-dark absolute inset-0 -z-10" />
        <div className="absolute right-1/4 top-0 -z-10 h-96 w-96 rounded-full bg-primary-500/20 blur-[120px]" />
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow dark>Applications</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Where we install boom barriers
            </h2>
            <p className="mt-4 text-lg text-white/70">From gated societies to freight zones, sized for every entrance.</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {APPLICATIONS.map(({ icon: Icon, title, desc }, i) => (
              <Reveal
                key={title}
                delay={(i % 3) * 80}
                className="rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-500/15 text-primary-300">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Arm types ───────────── */}
      <section className="section-padding bg-[#f6f9f7]">
        <div className="container-custom">
          <Reveal className="mx-auto mb-14 max-w-3xl text-center">
            <Eyebrow>Boom arm types</Eyebrow>
            <h2 className="heading-2 mt-4">Choose the right arm for your site</h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {ARMS.map((arm, i) => (
              <Reveal key={arm.type} delay={i * 90} className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
                <svg viewBox="0 0 80 56" className="h-14 w-20 text-primary-600" fill="none" aria-hidden="true">
                  <rect x="2" y="30" width="10" height="24" rx="2" className="fill-gray-200" />
                  <path d={arm.path} stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3 className="mt-5 font-display text-xl font-bold text-gray-900">{arm.type}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-gray-600">{arm.desc}</p>
                <div className="mt-6 rounded-xl bg-primary-50 px-4 py-2.5 text-sm font-medium text-primary-800 ring-1 ring-primary-100">
                  Best for: {arm.best}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Call to action ───────────── */}
      <section className="bg-[#f6f9f7] pb-20 md:pb-28">
        <div className="container-custom">
          <Reveal className="relative isolate overflow-hidden rounded-[2.5rem] bg-[#04210f] px-8 py-16 text-center text-white md:px-16 md:py-20">
            <div className="bg-grid-dark absolute inset-0 -z-10" />
            <div className="absolute left-1/2 top-0 -z-10 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/40 blur-[100px]" />
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Ready to secure your entrance?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
              Get a free site assessment and a boom barrier quote. Installation across Mumbai, Navi Mumbai, Thane and Pune within days.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 font-semibold text-[#04210f] transition-all hover:-translate-y-0.5 hover:bg-primary-400">
                Request quote <FiArrowRight />
              </Link>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-white/10">
                <FaWhatsapp size={20} /> WhatsApp us
              </a>
              <a href="tel:+919321855377" className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold ring-1 ring-white/25 transition-all hover:-translate-y-0.5 hover:bg-white/10">
                <FiPhone /> Call now
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
