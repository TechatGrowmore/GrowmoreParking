import { FiCheckCircle, FiUsers } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Valet Parking Services in Mumbai, Pune, Navi Mumbai & Thane | Growmore Parking Solutions',
  description: 'Professional valet parking services in Mumbai, Pune, Navi Mumbai, Thane & Bandra for corporates, malls, events, hotels & residential complexes. Stack parking & event valet specialists. Trained attendants available 24/7.',
  keywords: 'valet parking services Mumbai, valet parking services Pune, valet parking Navi Mumbai, valet parking Thane, corporate valet parking Mumbai, corporate valet parking Pune, event valet parking Mumbai, event valet parking Pune, wedding valet parking Mumbai, sangeet valet parking, reception valet parking, conference parking, gala dinner parking, hotel valet parking, 5-star hotel valet parking, restaurant valet parking, banquet hall parking, mall valet parking, hospital valet parking Mumbai, IT park parking management, residential valet parking, society parking management, gated community parking, stack parking Mumbai, stack parking system India, mechanical parking system India, automated multi-level parking, puzzle parking system, tower parking system, car stackers India, parking management company Mumbai, parking management services India, managed parking solutions, car parking management Mumbai, facility management parking, parking outsourcing company, valet parking contractor, car park operators India, valet attendants Mumbai, uniformed parking staff, trained valet drivers, 24/7 valet parking, professional parking attendants India, luxury valet parking, VIP valet parking, visitor parking management, employee parking management, cashless valet parking, digital parking management, valet token system',
  alternates: {
    canonical: 'https://growmoreparking.com/services',
  },
}

export default function Services() {
  const services = [
    {
      id: 'valet',
      icon: <FiUsers size={48} />,
      title: 'Professional Valet Parking Services',
      description: 'Premium valet parking services with highly trained professionals ensuring exceptional customer experience for all types of facilities.',
      features: [
        'Highly trained and courteous valet attendants',
        'Uniformed staff with ID badges',
        'Quick and efficient vehicle handling',
        'Insurance coverage for all vehicles',
        'Real-time vehicle tracking',
        'Digital ticketing system',
        'Customer satisfaction guarantee',
        'Event-specific valet services',
        'Peak hour traffic management',
        'VIP and premium vehicle handling',
        '24/7 service availability',
        'Multi-location support'
      ],
      benefits: [
        'Enhanced customer experience',
        'Reduced parking time',
        'Professional brand image',
        'Hassle-free parking management',
        'Increased customer satisfaction',
        'Space optimization'
      ]
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* <div className="inline-block mb-4">
              <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Currently Available
              </span>
            </div> */}
            <h1 className="heading-1 text-white">Professional Valet Parking Services</h1>
            <p className="text-xl text-primary-100 leading-relaxed">
              Our flagship service: Exceptional valet parking solutions for corporates, malls, events, and hospitality. 
              Trained professionals ensuring seamless parking experience for your guests and customers.
            </p>
            {/* <p className="text-lg text-primary-200">
              <strong>More innovative solutions launching soon!</strong> Stay tuned for exciting new offerings.
            </p> */}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div 
                key={service.id} 
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="inline-block p-4 bg-primary-100 rounded-2xl text-primary-600">
                    {service.icon}
                  </div>
                  <h2 className="heading-2">{service.title}</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div>
                    <h3 className="text-xl font-bold mb-4 text-gray-900">Key Benefits</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <FiCheckCircle className="text-primary-600 flex-shrink-0" size={20} />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link href="/contact" className="btn-primary inline-block">
                    Get Quote for This Service
                  </Link>
                </div>

                {service.id === 'valet' ? (
                  // Special valet parking image gallery
                  <div className={`space-y-4 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    {/* Featured Attendant Image */}
                    <div className="relative h-[300px] rounded-xl overflow-hidden shadow-lg mb-4">
                      <Image 
                        src="/Valet/5.webp" 
                        alt="Professional valet attendants in uniform" 
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <div className="inline-block bg-green-500 px-2 py-1 rounded text-xs font-semibold text-white mb-2">
                          Our Team
                        </div>
                        <p className="text-white font-semibold">Professional Valet Attendants</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg">
                        <Image 
                          src="/Valet/1.webp" 
                          alt="Valet parking slot signage" 
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg">
                        <Image 
                          src="/Valet/image1.webp" 
                          alt="Two-wheeler parking management" 
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg">
                        <Image 
                          src="/Valet/3.webp" 
                          alt="Organized bike parking slots" 
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg">
                        <Image 
                          src="/Valet/4.webp" 
                          alt="Car parking valet service" 
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                    <div className="bg-primary-50 rounded-xl p-6">
                      <h3 className="text-lg font-bold mb-3 text-gray-900">Features Included</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {service.features.slice(0, 6).map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <FiCheckCircle className="text-primary-600 flex-shrink-0 mt-0.5" size={16} />
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  // Standard features box for other services
                  <div className={`bg-gray-50 rounded-2xl p-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h3 className="text-xl font-bold mb-6 text-gray-900">Features Included</h3>
                    <div className="grid gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-white p-4 rounded-lg">
                          <FiCheckCircle className="text-primary-600 flex-shrink-0 mt-0.5" size={18} />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features & Technology */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2 mb-4">What We Bring to Your Facility</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional equipment and trained staff for superior valet parking experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Professional Uniforms',
                description: 'Branded uniforms with ID badges for all valet attendants ensuring professional appearance'
              },
              {
                title: 'Digital Ticketing',
                description: 'Modern ticketing systems with barcode tracking for quick vehicle retrieval'
              },
              {
                title: 'Vehicle Tracking',
                description: 'Real-time tracking system to locate and retrieve vehicles efficiently'
              },
              {
                title: 'Insurance Coverage',
                description: 'Comprehensive insurance for all vehicles under our care for complete peace of mind'
              },
              {
                title: 'Communication Devices',
                description: 'Walkie-talkies and mobile devices for seamless team coordination'
              },
              {
                title: 'Safety Equipment',
                description: 'Traffic cones, barriers, and signage for organized parking operations'
              },
              {
                title: 'Training Program',
                description: 'Continuous training for staff on customer service and safe vehicle handling'
              },
              {
                title: 'Reporting System',
                description: 'Daily reports on parking operations, vehicle count, and customer feedback'
              },
              {
                title: '24/7 Support',
                description: 'Round-the-clock management support for any operational requirements'
              }
            ].map((tech, index) => (
              <div key={index} className="card">
                <h3 className="text-lg font-bold mb-3 text-gray-900">{tech.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Valet App Section */}
      <section className="section-padding bg-white" id="smart-valet">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Content — left */}
            <div className="space-y-6 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-green-200">
                📲 New Product
              </div>
              <h2 className="heading-2">Smart Valet App</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Optimize your valet parking operations &amp; allow your customers and visitors to request their car in advance — so they never have to wait at the valet desk.
              </p>

              {/* KPI strip */}
              <div className="grid grid-cols-3 gap-4 bg-gray-900 rounded-2xl p-5 text-white">
                {[
                  { num: '700%+', label: 'Ticket Savings' },
                  { num: '0 min', label: 'Guest Wait Time' },
                  { num: '100%', label: 'Paperless' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-black text-primary-400">{stat.num}</div>
                    <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {[
                  'Paperless QR-code ticketing — save 700%+ on tickets',
                  'Guests request car in advance from their phone',
                  'Valet manager gets instant notification & assigns driver',
                  'Real-time car status updates for guests',
                  'Live dashboard with driver & vehicle tracking',
                  'No queues at valet desk — even during peak hours',
                  'Eco-friendly reusable QR tickets',
                  'Improves driver productivity & accountability',
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <FiCheckCircle className="text-primary-600 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{b}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/smart-valet" className="btn-primary inline-flex items-center gap-2">
                  View Full Details →
                </Link>
                <a
                  href="https://wa.me/919321855377?text=Hi%20Growmore%20Parking%2C%20I%20am%20interested%20in%20a%20demo%20of%20your%20Smart%20Valet%20App.%20Please%20schedule%20a%20demo%20for%20me."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg"
                >
                  <FaWhatsapp size={18} /> Request a Demo
                </a>
              </div>
            </div>

            {/* Mock UI — right */}
            <div className="relative lg:order-2">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-2xl text-white">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center font-bold text-sm">SV</div>
                    <div>
                      <div className="font-bold text-sm">Smart Valet</div>
                      <div className="text-xs text-gray-400">Valet Management App</div>
                    </div>
                  </div>
                  <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">● Live</span>
                </div>

                <div className="bg-white bg-opacity-10 rounded-2xl p-4 mb-4">
                  <div className="text-xs text-gray-400 mb-3 uppercase tracking-widest">Car Request Status</div>
                  <div className="space-y-3">
                    {[{label:'Request received',done:true,time:'6:14 PM'},{label:'Car is on its way',done:true,time:'6:16 PM'},{label:'Arrived',done:false,time:'ETA 2 min'}].map((item,i)=>(
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={"w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-xs " + (item.done ? 'bg-primary-600 border-primary-600' : 'border-gray-500')}>
                            {item.done && '✓'}
                          </div>
                          <span className={"text-sm " + (item.done ? 'text-white font-medium' : 'text-gray-500')}>{item.label}</span>
                        </div>
                        <span className="text-xs text-gray-400">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[{icon:'▦',label:'QR Ticket'},{icon:'🔔',label:'Alerts'},{icon:'📊',label:'Dashboard'}].map((item,i)=>(
                    <div key={i} className="bg-white bg-opacity-10 rounded-xl p-3 text-center">
                      <div className="text-2xl mb-1">{item.icon}</div>
                      <div className="text-xs text-gray-400">{item.label}</div>
                    </div>
                  ))}
                </div>

                <a
                  href="https://wa.me/919321855377?text=Hi%20Growmore%20Parking%2C%20I%20am%20interested%20in%20a%20demo%20of%20your%20Smart%20Valet%20App.%20Please%20schedule%20a%20demo%20for%20me."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-xl text-sm transition-colors"
                >
                  <FaWhatsapp size={16} /> Schedule a Demo
                </a>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-primary-500 text-white px-4 py-2 rounded-2xl text-sm font-bold shadow-xl rotate-3">
                🌿 Eco-friendly
              </div>
              <div className="absolute -bottom-4 -left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-2xl text-sm font-bold shadow-xl -rotate-2">
                🔔 Zero Wait!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boom Barriers Section */}
      <section className="section-padding bg-gray-50" id="boom-barriers">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src="/boom-barrier/hero.webp"
                alt="Growmore Parking automatic boom barrier at corporate entrance"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                  🚧 Boom Barriers
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-primary-200">
                Access Control
              </div>
              <h2 className="heading-2">Automatic Boom Barrier Systems</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Growmore Parking supplies, installs, and maintains enterprise-grade boom barrier systems
                across Mumbai, Pune &amp; Maharashtra — engineered for speed, security, and seamless
                integration with RFID, ANPR, FASTag &amp; QR-code technologies.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {[
                  'RFID card, tag & mobile app access',
                  'ANPR Automatic Number Plate Recognition',
                  'FASTag & QR Code integration',
                  'Built-in vehicle safety sensors',
                  'IP54-rated weatherproof housing',
                  '1.5s ultra-fast opening speed',
                  'Straight, folding & telescopic arm options',
                  '1-Year on-site warranty + AMC available',
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <FiCheckCircle className="text-primary-600 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{b}</span>
                  </div>
                ))}
              </div>
              <Link href="/boom-barriers" className="btn-primary inline-flex items-center gap-2">
                View Full Details →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Dashboard Section */}
      <section className="section-padding bg-white" id="smart-dashboard">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* Content — left */}
            <div className="space-y-6 lg:order-1">
              <div className="inline-block bg-primary-100 text-primary-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-primary-200">
                Real-Time Monitoring
              </div>
              <h2 className="heading-2">Smart Parking Dashboard</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Take full command of your parking facility with Growmore's real-time Smart Dashboard.
                Monitor every vehicle, every barrier, and every rupee — all from one intelligent control centre.
              </p>

              {/* Dashboard KPI strip */}
              <div className="grid grid-cols-3 gap-4 bg-gray-900 rounded-2xl p-5 text-white">
                {[
                  { num: 'LIVE', label: 'Occupancy Feed' },
                  { num: '360°', label: 'Camera View' },
                  { num: '24/7', label: 'Auto Alerts' },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-black text-primary-400">{stat.num}</div>
                    <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {[
                  'Live vehicle entry & exit tracking',
                  'Real-time boom barrier open/close status',
                  'Parking occupancy heatmaps by zone',
                  'Revenue analytics & shift reports',
                  'ANPR camera live feed integration',
                  'Instant SMS/email alerts on anomalies',
                  'Multi-site management from one login',
                  'Role-based access for staff & managers',
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <FiCheckCircle className="text-primary-600 flex-shrink-0" size={18} />
                    <span className="text-gray-700">{b}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Request a Demo →
              </Link>
            </div>

            {/* Dashboard image — right */}
            <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-2xl group lg:order-2">
              <Image
                src="/smart-dashboard.webp"
                alt="Growmore Parking Smart Dashboard - real-time parking management control centre"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-primary-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
                  📊 Smart Dashboard
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold">Ready for Professional Valet Services?</h2>
            <p className="text-xl text-primary-100">
              Let's discuss your valet parking requirements and design a service plan 
              that perfectly fits your facility's needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="bg-white text-primary-600 font-semibold py-3 px-8 rounded-lg hover:bg-primary-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-block">
                Schedule Consultation
              </Link>
              <a href="https://wa.me/919321855377?text=Hi%2C%20I'm%20interested%20in%20your%20professional%20valet%20parking%20services.%20I%20would%20like%20to%20discuss%20my%20requirements." 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="bg-green-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 inline-flex items-center gap-2">
                <FaWhatsapp size={20} />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
