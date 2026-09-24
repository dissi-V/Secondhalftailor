import React from "react";
import { Link } from "react-router-dom";
import { Shirt, ArrowRight } from "lucide-react";
import background1 from "../assets/background1.jpeg";
import logo from "../assets/logoicon.svg";

const NAV_LINKS = [
  { label: "Shop", to: "/shop" },
  { label: "Custom Order", to: "/custom-order" },
  { label: "Our Story", to: "/our-story" },
  { label: "FAQ", to: "/faq" },
];

export function Nav() {
  return (
    <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="Second Half Tailor" className="h-20 w-auto" />
        <span className=" font-logo text-2xl font-semibold tracking-[0.15em] text-[#B88D3C]">
          SECOND HALF
          <br className="hidden sm:block" /> TAILOR
        </span>
      </Link>
      <ul className="hidden items-center gap-8 text-xs font-medium uppercase tracking-widest md:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="transition hover:text-[#C9A96A]">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-[#15100c] text-[#F3EFE7]">
      <img
        src={background1}
        alt="Gikomba Market, Nairobi"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#15100c] via-[#15100c]/70 to-transparent" />

      <Nav />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-4 md:px-10 md:pb-28">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-[#C9A96A]/80">
          Gikomba Market · Nairobi · Kenya
        </p>
        <h1 className="max-w-xl font-serif text-5xl leading-[1.05] md:text-6xl">
          Football shirts.
          <br />
          Reimagined.
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F3EFE7]/80">
          Every garment begins as an authentic pre-owned football shirt
          discovered in Nairobi's second-hand markets. Individually
          redesigned by Rahab Musungu and handmade for football fans around
          the world.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/shop"
            className="flex items-center gap-2 bg-[#F3EFE7] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#15100c] transition hover:bg-white"
          >
            Explore Collection <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/our-story"
            className="border border-[#F3EFE7]/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest transition hover:border-[#F3EFE7]"
          >
            Our Story
          </Link>
        </div>
      </div>
    </header>
  );
}