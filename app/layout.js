import Script from 'next/script'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'
import OrganizationSchema from '@/components/OrganizationSchema'
import WebSiteSchema from '@/components/WebSiteSchema'

// Fonts loaded via Google Fonts stylesheet in <head> for resilient offline/CI builds

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'https://growmoreparking.com'),
  title: {
    default: 'Valet Parking Services in Mumbai, Navi Mumbai, Thane | Growmore Parking Solutions',
    template: '%s | Growmore Parking Solutions'
  },
  description: 'Professional valet parking services in Mumbai, Navi Mumbai, Thane, Kalyan & Bandra. Expert parking attendants for corporates, malls, events, hotels & residential complexes. Available 24/7.',
  keywords: 'valet parking Mumbai, valet parking Navi Mumbai, valet parking Thane, valet parking Kalyan, valet parking Bandra, valet services Mumbai, parking attendants Mumbai, professional valet parking, corporate valet parking Mumbai, event valet services Mumbai, mall valet parking, hotel valet parking, residential valet parking, valet parking management Mumbai, car parking services Mumbai, valet parking company Mumbai, best valet parking Mumbai, 24/7 valet parking, trained valet staff Mumbai, valet parking Bandra West',
  authors: [{ name: 'Growmore Parking Solutions' }],
  creator: 'Growmore Parking Solutions Pvt Limited',
  publisher: 'Growmore Parking Solutions Pvt Limited',
  icons: {
    icon: '/logo/logo2-480.webp',
    shortcut: '/logo/logo2-480.webp',
    apple: '/logo/logo2-480.webp',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://growmoreparking.com',
    title: 'Valet Parking Services in Mumbai, Navi Mumbai, Thane | Growmore Parking',
    description: 'Professional valet parking services in Mumbai, Navi Mumbai, Thane, Kalyan & Bandra. Expert parking attendants for corporates, malls, events, hotels. Available 24/7.',
    siteName: 'Growmore Parking Solutions',
    images: [
      {
        url: '/logo/logo.webp',
        width: 1200,
        height: 630,
        alt: 'Growmore Parking Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Valet Parking Services in Mumbai, Navi Mumbai, Thane | Growmore Parking',
    description: 'Professional valet parking services in Mumbai, Navi Mumbai, Thane, Kalyan & Bandra. Expert parking attendants available 24/7.',
    images: ['/logo/logo.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // NOTE: Do NOT set a global canonical here — each page sets its own via alternates.canonical
  // GSC verified via GoDaddy DNS — no verification meta tag needed
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Google Analytics */}
        {gaId && (
          <>
            <Script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        <OrganizationSchema />
        <WebSiteSchema />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  )
}
