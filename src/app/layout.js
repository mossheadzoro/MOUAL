import './globals.css';

export const metadata = {
  title: 'MOUAL | Next-Gen AI-Powered Cloud ERP for Retail Jewellery',
  description: "India's first AI-powered cloud-based ERP software specifically built for Retail Jewellery. Real-time Karat valuation, RFID smart vault audits, automated hallmarking billing, and VIP customer schemes.",
  keywords: ['Jewellery ERP', 'Gold ERP India', 'Moual Jewellery Software', 'Retail Jewellery POS', 'Karat Accounting', 'Jewellery RFID Inventory'],
  icons: {
    icon: '/assets/RING 2.webp',
  },
};

export const viewport = {
  themeColor: '#050507',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
