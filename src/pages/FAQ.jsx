import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Why do football shirts travel from Europe to Kenya and back again?",
    a: "Every year, thousands of second-hand football shirts are exported from Europe to Kenya as part of the global trade in used clothing. In Nairobi's markets, we give selected shirts a second life through design and tailoring. They then return to Europe — not as second-hand clothing, but as contemporary fashion with a unique story. We think that's a journey worth celebrating.",
  },
  {
    q: "Do you make other products than the ones so far shown on the website?",
    a: "We envisage several other products, including bucket hats, bean bags, purses, toiletry bags, Christmas stockings, lingerie, toys (including dolls and African animals), and dog beds. We will later also explore fun men's wear. We are open to suggestions and orders.",
  },
  {
    q: "Do you only do football shirts?",
    a: "The markets in Nairobi also have shirts for baseball, basketball, hockey, rugby and more. Feel free to come with questions, and we'll see what we can do.",
  },
  {
    q: "Can I support your project even if I don't want to buy anything?",
    a: "Very much so — we invite all partners to join this project.",
  },
  {
    q: "Are the football shirts authentic?",
    a: "Yes. Every garment begins with an authentic, pre-owned football shirt. We carefully source original shirts from Nairobi's second-hand markets and inspect every shirt thoroughly before selecting it for a new life. If we are in doubt regarding the authenticity of a shirt, we send you pictures or videos of it prior to the design.",
  },
  {
    q: "Are all products one of a kind?",
    a: "Yes. Every piece is made from an individual football shirt, meaning no two garments are ever identical.",
  },
  {
    q: "Can I choose my favourite football club?",
    a: "Absolutely. Tell us your favourite club, national team, preferred garment and your size. We'll search Nairobi's markets for the best authentic shirt we can find and create a bespoke piece just for you. Availability naturally depends on what can be found.",
  },
  {
    q: "Can I send you my own football shirt to be redesigned?",
    a: "Yes. If you have a shirt with special memories, we can transform it into a new garment while preserving its personal story. Contact us before shipping to us in Kenya so we can discuss your ideas and shipping.",
  },
  {
    q: "I am visiting Kenya. Can I bring old shirts for you to upcycle?",
    a: "Totally. It can be done in a day or so while you're here. We can take your measurements too, if you like.",
  },
  {
    q: "I am based in Nairobi and I have second-hand t-shirts to sell. Interested?",
    a: "Yes! Contact us at rahab@secondhalftailor.com",
  },
  {
    q: "Can I visit the markets myself?",
    a: "Yes! Join us on a guided football shirt safari through Nairobi's bustling second-hand markets. We'll search for hidden football treasures together. Tours are available for a daily fee.",
  },
  {
    q: "How long does it take to make a custom order?",
    a: "It depends on whether we already have a suitable shirt and on our current workload. If we first need to source a particular club or national team, the process may take longer. We will keep you informed throughout the journey.",
  },
  {
    q: "I see pictures of a vintage shirt on your website that has not yet been redesigned. Can I buy it unaltered?",
    a: "Yes. Contact us and we'll land on a price.",
  },
  {
    q: "Are the garments machine washable?",
    a: "Yes. We recommend washing at low temperatures and avoiding tumble drying to help preserve both the original football shirt fabric and our craftsmanship for many years.",
  },
  {
    q: "What sizes do you offer?",
    a: "Every garment is individually made, allowing us to create pieces in a wide range of sizes. Simply provide your measurements or usual clothing size when ordering.",
  },
  {
    q: "Do you ship internationally?",
    a: "Absolutely. We ship to customers around the world using a range of delivery options to suit different budgets and delivery times. Please visit our Shipping Information sheet for current prices and estimated transit times. Note that our most affordable and sustainable shipping method, surface mail, offers limited tracking.",
  },
  {
    q: "Do you also ship to Asia or America?",
    a: "Yes. We ship anywhere. Some of our pre-loved t-shirts are from Asian football teams, US baseball teams and more.",
  },
  {
    q: "Can I buy a gift card?",
    a: "Absolutely. But keep in mind that the production of an item depends on the availability of the second-hand football shirts. Simply email us, and we'll help you arrange the perfect gift.",
  },
  {
    q: "Will my garment look exactly like the product photo?",
    a: "Not necessarily. Every football shirt is unique, and every garment is handmade. The photos on our website showcase the design, style, and craftsmanship, but your piece will always be one of a kind. Each garment is individually tailored to make the best use of the original football shirt, with the placement of logos, sponsors, badges, and other design elements determining the final look.",
  },
  {
    q: "Where are your products made?",
    a: "Every garment is designed and handcrafted in Nairobi, Kenya.",
  },
  {
    q: "Can I return a custom-made item?",
    a: "Because every custom garment is individually designed and made specifically for you, custom orders cannot normally be returned unless there is a production fault.",
  },
  {
    q: 'Why is the company called "Second Half Tailor"?',
    a: "Football matches have two halves. We believe football shirts deserve one too. Every shirt has already lived its first life on the pitch, in the stands or with supporters. Through craftsmanship, it begins its second half as a unique fashion piece.",
  },
  {
    q: "Why do some products cost more than others?",
    a: "The price reflects several factors, including the rarity of the original football shirt, the complexity of the tailoring, the time required to create the garment, and the uniqueness of the final design. Every piece is handmade and produced as a one-of-one creation — some pieces consist of several shirts sewn together.",
  },
  {
    q: "Can I reach you via WhatsApp?",
    a: "Yes, the number at the bottom of the website is our number on WhatsApp, Signal and Telegram.",
  },
];

function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="py-2">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
        aria-expanded={isOpen}
      >
        <h3 className="font-serif text-lg">{item.q}</h3>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-[#1B1712]/40 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-200 ease-in-out ${
          isOpen ? "grid-rows-[1fr] pb-4 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <p className="max-w-2xl text-sm leading-relaxed text-[#1B1712]/60">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
        FAQ
      </p>
      <h1 className="mt-2 font-serif text-4xl">Common Questions</h1>
      <p className="mt-3 text-sm text-[#1B1712]/50">
        Tap a question to see the answer.
      </p>

      <div className="mt-10 divide-y divide-[#1B1712]/10">
        {FAQS.map((item, i) => (
          <FAQItem
            key={item.q}
            item={item}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </div>
  );
}