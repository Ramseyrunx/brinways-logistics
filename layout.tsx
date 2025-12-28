import "./globals.css";

export const metadata = {
  title: "BrinWays Logistics | Reliable Transport & Moving Services in Kenya",
  description:
    "BrinWays Logistics offers transport, moving, storage, truck leasing and delivery services across Kenya. Free pickups within Nairobi.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}