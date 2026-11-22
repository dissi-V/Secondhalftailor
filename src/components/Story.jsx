import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import storyImage from "../assets/Rediscovered.jpeg";

const storyParagraphs = [
  "Every product we sell begins with an authentic, pre-owned, pre-loved football shirt. Instead of ending up forgotten in a wardrobe or landfill, it begins a new journey.",
  "Behind every creation is Rahab Musungu — a lifelong football enthusiast, designer, and the founder of our company. Rahab personally searches Nairobi's famous second-hand markets for authentic European football shirts, selecting each one for its quality, character, and potential. She then designs every garment and transforms each shirt into a unique fashion piece. No two pieces are ever identical.",
  "Every garment is individually designed and tailor-made to suit your preferences. Tell us the club you love, the style you're looking for, and your size, and we'll search the Kenyan markets for the best authentic shirt we can find. Based on availability, Rahab will create a bespoke design exclusively for you. Whether it's a fitted dress, a stylish top, or dogwear, every piece is handcrafted from an authentic vintage football shirt.",
  "Once completed, your one-of-a-kind creation begins its journey back to Europe — transformed from a football shirt into contemporary fashion with a story. From Europe to Africa and back again, every garment is given a second life, rescued from the second-hand markets of Nairobi, reimagined through skilled craftsmanship, and returned as a truly unique piece of wearable design.",
  "Our mission is to combine sustainability, craftsmanship, and football culture. By giving authentic shirts a new purpose, we reduce textile waste while celebrating the clubs, memories, and communities that make football special. Before and after production, every shirt is thoroughly inspected and washed, ensuring it arrives fresh, clean, and ready to wear.",
];

export default function Story({ full = false }) {
  return (
    <section
      className={`mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-10 md:grid-cols-2 ${
        full ? "md:items-start" : "md:items-center"
      } md:px-10 md:py-16`}
    >
      <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#eee]">
        <img
          src={storyImage}
          alt="Rahab selecting a football shirt at a Nairobi second-hand market"
          className="h-full w-full object-cover"
        />
      </div>
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
          Our Story
        </p>
        <h2 className="font-serif text-3xl leading-tight md:text-4xl">
          From Europe to Africa
          <br /> and back again.
        </h2>
        {full ? (
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#1B1712]/70">
            {storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#1B1712]/70">
              We give authentic, pre-loved football shirts a second life. Rahab
              finds each shirt in Nairobi and transforms it into a one-of-a-kind,
              handcrafted piece — made to carry its story forward.
            </p>
            <Link
              to="/our-story"
              className="mt-6 flex w-fit items-center gap-2 border border-[#1B1712] px-6 py-3 text-xs font-semibold uppercase tracking-widest transition hover:bg-[#1B1712] hover:text-white"
            >
              Read More <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
