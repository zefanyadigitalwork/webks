import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap"
});

export const metadata = {
  title: {
    default: "CreativeTech — Design meets technology",
    template: "%s — CreativeTech"
  },
  description:
    "Agensi kreatif yang mempertemukan desain penuh empati dengan teknologi yang bekerja dengan baik."
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={outfit.variable}>
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
