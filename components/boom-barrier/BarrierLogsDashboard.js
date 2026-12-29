import { FiCheckCircle, FiDownload, FiAlertTriangle, FiCamera, FiUserCheck, FiBell } from 'react-icons/fi'
import Reveal from '@/components/Reveal'

// Illustrative sample data for the dashboard preview.
const KPIS = [
  { label: 'Entries today', value: '412' },
  { label: 'Exits today', value: '376' },
  { label: 'Currently inside', value: '36' },
  { label: 'Avg. time on site', value: '5 h 42 m' },
  { label: 'Denied attempts', value: '3', warn: true },
]

const ROWS = [
  { plate: 'MH 02 GP 1408', who: 'Employee', method: 'ANPR', gateIn: 'Gate 1', timeIn: '09:41:54', timeOut: '16:00:09', duration: '6 h 18 m', status: 'Exited' },
  { plate: 'MH 04 KT 2290', who: 'Visitor', method: 'QR pass', gateIn: 'Gate 1', timeIn: '10:12:31', timeOut: '11:05:47', duration: '53 m', status: 'Exited' },
  { plate: 'MH 01 DR 7731', who: 'Employee', method: 'RFID', gateIn: 'Gate 3', timeIn: '10:26:08', timeOut: '—', duration: '5 h 34 m', status: 'Inside' },
  { plate: 'MH 43 BX 5012', who: 'Vendor', method: 'ANPR', gateIn: 'Gate 2', timeIn: '11:48:15', timeOut: '—', duration: '4 h 12 m', status: 'Inside' },
  { plate: 'MH 12 QF 0934', who: 'Unregistered', method: 'ANPR', gateIn: 'Gate 1', timeIn: '13:02:40', timeOut: '—', duration: '—', status: 'Denied' },
  { plate: 'MH 02 LS 6618', who: 'Employee', method: 'FASTag', gateIn: 'Gate 1', timeIn: '14:37:22', timeOut: '—', duration: '1 h 23 m', status: 'Inside' },
]

const STATUS_STYLE = {
  Exited: 'bg-white/10 text-white/80',
  Inside: 'bg-primary-500/15 text-primary-300 ring-1 ring-primary-400/30',
  Denied: 'bg-red-500/15 text-red-300 ring-1 ring-red-400/30',
}

const CAPABILITIES = [
  { icon: FiCamera, title: 'Photo with every record', desc: 'Each entry and exit stores the plate image as evidence.' },
  { icon: FiUserCheck, title: 'Residents, staff & visitors', desc: 'Separate lists, pre-registered visitor passes and validity windows.' },
  { icon: FiBell, title: 'Blacklist alerts', desc: 'Instant alert to security when a blocked or unknown vehicle is read.' },
  { icon: FiDownload, title: 'Exportable reports', desc: 'Daily, monthly and per-vehicle reports in CSV or PDF.' },
]

export default function BarrierLogsDashboard() {
  return (
    <section className="relative isolate overflow-hidden bg-[#04210f] py-20 text-white md:py-28">
      <div className="bg-grid-dark absolute inset-0 -z-10" />
      <div className="absolute left-1/4 top-0 -z-10 h-96 w-96 rounded-full bg-primary-500/20 blur-[120px]" />

      <div className="container-custom">
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary-300 ring-1 ring-white/15">
            Logs dashboard
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Every entry and exit, on record.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Plate, time in, time out and duration for every vehicle, searchable from one dashboard.
          </p>
        </Reveal>

        {/* Dashboard window */}
        <Reveal className="rounded-[1.75rem] bg-white/5 p-1.5 ring-1 ring-white/15 backdrop-blur md:p-2">
          <div className="overflow-hidden rounded-[1.4rem] bg-[#0b120e] ring-1 ring-white/10">
            {/* Title bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:px-6">
              <div className="flex items-center gap-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </span>
                <span className="text-sm font-semibold text-white/90">Gate Console · Main Campus</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/70">Today</span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-white/50">Sample data</span>
              </div>
            </div>

            {/* KPIs */}
            <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3 lg:grid-cols-5">
              {KPIS.map((k) => (
                <div key={k.label} className="bg-[#0b120e] px-4 py-4 md:px-6 md:py-5">
                  <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/50">{k.label}</dt>
                  <dd className={`mt-1 font-display text-2xl font-bold md:text-3xl ${k.warn ? 'text-red-300' : 'text-white'}`}>
                    {k.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Log table */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] whitespace-nowrap text-left text-sm">
                <thead>
                  <tr className="border-y border-white/10 text-[11px] uppercase tracking-[0.12em] text-white/45">
                    <th className="px-4 py-3 font-medium md:px-6">Plate</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Access</th>
                    <th className="px-4 py-3 font-medium">Gate</th>
                    <th className="px-4 py-3 font-medium">Time in</th>
                    <th className="px-4 py-3 font-medium">Time out</th>
                    <th className="px-4 py-3 font-medium">Duration</th>
                    <th className="px-4 py-3 font-medium md:pr-6">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.plate} className="border-b border-white/5 last:border-0">
                      <td className="px-4 py-3.5 font-mono text-[13px] font-semibold tracking-wide text-white md:px-6">{r.plate}</td>
                      <td className="px-4 py-3.5 text-white/75">{r.who}</td>
                      <td className="px-4 py-3.5 text-white/75">{r.method}</td>
                      <td className="px-4 py-3.5 text-white/75">{r.gateIn}</td>
                      <td className="px-4 py-3.5 font-mono text-[13px] text-white/75">{r.timeIn}</td>
                      <td className="px-4 py-3.5 font-mono text-[13px] text-white/75">{r.timeOut}</td>
                      <td className="px-4 py-3.5 text-white/75">{r.duration}</td>
                      <td className="px-4 py-3.5 md:pr-6">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLE[r.status]}`}>
                          {r.status === 'Denied' ? <FiAlertTriangle size={12} /> : <FiCheckCircle size={12} />}
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
        <p className="mt-3 text-center text-xs text-white/40 sm:hidden">Swipe the table sideways to see all columns.</p>

        {/* Capabilities */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 80} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-500/15 text-primary-300">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
