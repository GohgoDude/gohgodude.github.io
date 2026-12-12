import type { Metadata } from "next";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "700", "800"]
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "600"]
});

export const metadata: Metadata = {
  title: "Goher Ali Syed",
  description: "My Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${publicSans.variable}`}
    >
      <body>
        <header className="nav">
          <a className="nav-name" href="/#top">Goher Ali Syed</a>
          <nav>
            <a href="/#education">Education</a>
            <a href="/#projects">Projects</a>
            <a href="/#resume">Resume</a>
            <a href="/#contact">Contact</a>
          </nav>
        </header>
        {children}
        <footer>
          <p>&copy; {new Date().getFullYear()} Goher Ali Syed</p>
        </footer>
      </body>
    </html>
  );
}
