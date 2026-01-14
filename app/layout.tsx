import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Sports Betting App",
  description: "Hello World webapp for lab01",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui" }}>
        <Navbar />

        <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px" }}>
          {children}
        </div>
      </body>
    </html>
  );
}