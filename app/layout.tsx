import "./globals.css";

export const metadata = {
  title: "Landing Page",
  description: "Demo Next.js + Tailwind Landing UI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  );
}
