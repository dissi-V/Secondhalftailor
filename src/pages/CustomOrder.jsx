import React, { useState } from "react";
import { ArrowRight, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { img } from "../data/products";
import customorder from "../assets/customorder.jpeg";


const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdeoqwqp";

const INITIAL_STATE = {
  club: "",
  style: "",
  size: "",
  email: "",
  name: "",
  message: "",
  website: "",
};

export default function CustomOrder() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/custom-order", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(formData),
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        setStatus("success");
        setFormData(INITIAL_STATE);
      } else {
        throw new Error(data.error || "Something went wrong.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-2 md:px-10">
      {/* Left — form */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
          Custom Order
        </p>
        <h1 className="mt-2 font-serif text-4xl">Can't find your club?</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1B1712]/70">
          Tell us the club you love, the style you want and your size. Rahab
          will search Nairobi's markets for the perfect authentic shirt and
          create a bespoke design exclusively for you.
        </p>

        {/* Success state */}
        {status === "success" && (
          <div className="mt-6 flex items-start gap-3 border border-green-200 bg-green-50 p-4">
            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
            <div>
              <p className="text-sm font-medium text-green-800">
                Request sent successfully!
              </p>
              <p className="mt-1 text-sm text-green-700">
                Rahab will be in touch shortly to discuss your custom piece.
              </p>
            </div>
          </div>
        )}

        {/* Error state */}
        {status === "error" && (
          <div className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div>
              <p className="text-sm font-medium text-red-800">
                Something went wrong
              </p>
              <p className="mt-1 text-sm text-red-700">
                {errorMessage || "Please try again or email us directly at rahab@secondhalftailor.com"}
              </p>
            </div>
          </div>
        )}

        {/* Form */}
        {status !== "success" && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-4"
          >
            <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            />

            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium uppercase tracking-wide text-[#1B1712]/60">
                  Your Name <span className="text-[#C9A96A]">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Smith"
                  className="border border-[#1B1712]/20 bg-transparent px-4 py-3 text-sm focus:border-[#C9A96A] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium uppercase tracking-wide text-[#1B1712]/60">
                  Email Address <span className="text-[#C9A96A]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="border border-[#1B1712]/20 bg-transparent px-4 py-3 text-sm focus:border-[#C9A96A] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wide text-[#1B1712]/60">
                Club or Team <span className="text-[#C9A96A]">*</span>
              </label>
              <input
                type="text"
                name="club"
                required
                value={formData.club}
                onChange={handleChange}
                placeholder="e.g. Arsenal, Liverpool, Brazil national team"
                className="border border-[#1B1712]/20 bg-transparent px-4 py-3 text-sm focus:border-[#C9A96A] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium uppercase tracking-wide text-[#1B1712]/60">
                  Style <span className="text-[#C9A96A]">*</span>
                </label>
                <select
                  name="style"
                  required
                  value={formData.style}
                  onChange={handleChange}
                  className="border border-[#1B1712]/20 bg-[#FAF7F2] px-4 py-3 text-sm focus:border-[#C9A96A] focus:outline-none"
                >
                  <option value="">Select a style</option>
                  <option>Dress</option>
                  <option>Top</option>
                  <option>Tops with Skirt</option>
                  <option>Swimwear</option>
                  <option>Dogwear</option>
                  <option>Accessories</option>
                  <option>Not sure — open to suggestions</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium uppercase tracking-wide text-[#1B1712]/60">
                  Size <span className="text-[#C9A96A]">*</span>
                </label>
                <select
                  name="size"
                  required
                  value={formData.size}
                  onChange={handleChange}
                  className="border border-[#1B1712]/20 bg-[#FAF7F2] px-4 py-3 text-sm focus:border-[#C9A96A] focus:outline-none"
                >
                  <option value="">Select a size</option>
                  <option>XS</option>
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XL</option>
                  <option>XXL</option>
                  <option>Custom measurements</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium uppercase tracking-wide text-[#1B1712]/60">
                Anything else? (optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Any special requests, colour preferences, occasion, or other details..."
                className="border border-[#1B1712]/20 bg-transparent px-4 py-3 text-sm focus:border-[#C9A96A] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="flex w-fit items-center gap-2 bg-[#1B1712] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#1B1712]/80 disabled:opacity-50"
            >
              {status === "submitting" ? (
                <>
                  <Loader className="h-3.5 w-3.5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Request Your Club <ArrowRight className="h-3.5 w-3.5" />
                </>
              )}
            </button>

            <p className="font-serif text-sm italic text-[#1B1712]/40">
              Made just for you
            </p>
          </form>
        )}
      </div>

      {/* Right — image */}
      <div className="overflow-hidden rounded-sm bg-[#eee] md:h-full md:min-h-[500px]">
        <img
          src={customorder}
          alt="Custom tailoring detail"
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}