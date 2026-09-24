import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send, Mail, Loader, CheckCircle } from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import logo from "../assets/logoicon.svg";

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setEmail("");
      } else {
        throw new Error(data.error || "Something went wrong");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message);
    }
  };

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 text-sm text-[#F3EFE7]/80">
        <CheckCircle className="h-4 w-4 text-[#C9A96A]" />
        You're on the list — we'll be in touch from Nairobi.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          required
          className="w-full border border-[#F3EFE7]/20 bg-transparent px-4 py-3 text-sm placeholder:text-[#F3EFE7]/40 focus:border-[#C9A96A] focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="shrink-0 bg-[#C9A96A] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#15100c] transition hover:bg-[#dab97e] disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader className="h-4 w-4 animate-spin" />
          ) : (
            "Join Us"
          )}
        </button>
      </div>
      {status === "error" && (
        <p className="text-xs text-red-400">
          {errorMsg || "Something went wrong — try again or email us directly."}
        </p>
      )}
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#15100c] text-[#F3EFE7]/80">
      {/* Newsletter strip */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 border-b border-[#F3EFE7]/10 px-6 py-10 md:flex-row md:items-center md:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F3EFE7]">
            Stay In The Loop
          </p>
          <p className="mt-1 text-sm text-[#F3EFE7]/60">
            Be the first to know about new arrivals and stories from Nairobi.
          </p>
        </div>
        <NewsletterForm />
      </div>

      {/* Footer grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4 md:px-10">
        <div className="col-span-2 sm:col-span-1">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Second Half Tailor" className="h-6 w-auto" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#F3EFE7]">
              Second Half
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#F3EFE7]/50">
            Football shirts. Reimagined.
            <br />
            Designed in Nairobi. Loved worldwide.
            <br />© 2026 Second Half Tailor. All rights reserved.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F3EFE7]">
            Shop
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#F3EFE7]/50">
            <li><Link to="/shop" className="hover:text-[#F3EFE7]">All Products</Link></li>
            <li><Link to="/shop" className="hover:text-[#F3EFE7]">Dresses</Link></li>
            <li><Link to="/shop" className="hover:text-[#F3EFE7]">Tops</Link></li>
            <li><Link to="/shop" className="hover:text-[#F3EFE7]">Swimwear</Link></li>
            <li><Link to="/shop" className="hover:text-[#F3EFE7]">Dogwear</Link></li>
            <li><Link to="/shop" className="hover:text-[#F3EFE7]">Accessories</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F3EFE7]">
            Info
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#F3EFE7]/50">
            <li><Link to="/custom-order" className="hover:text-[#F3EFE7]">Custom Order</Link></li>
            <li><Link to="/our-story" className="hover:text-[#F3EFE7]">Our Story</Link></li>
            <li><Link to="/faq" className="hover:text-[#F3EFE7]">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F3EFE7]">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-xs text-[#F3EFE7]/50">
            <li>hello@secondhalftailor.com</li>
            <li>+254 123 456 678</li>
            <li>Nairobi, Kenya</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram className="h-4 w-4 hover:text-[#C9A96A]" />
            </a>
            <a href="mailto:hello@secondhalftailor.com">
              <Mail className="h-4 w-4 hover:text-[#C9A96A]" strokeWidth={1.5} />
            </a>
            <a href="https://t.me" target="_blank" rel="noreferrer">
              <Send className="h-4 w-4 hover:text-[#C9A96A]" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}