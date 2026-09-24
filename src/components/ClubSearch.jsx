import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { ALL_CLUBS, PRODUCTS, img } from "../data/shopProducts";

export default function ClubSearch({ onSelectClub }) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef(null);

  // Close the suggestion list if you click outside it
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toLowerCase();
    return ALL_CLUBS.filter((club) => club.toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  const handlePick = (club) => {
    setQuery(club);
    setIsFocused(false);
    onSelectClub(club);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSelectClub(query.trim());
    setIsFocused(false);
  };

  return (
    <div ref={wrapperRef} className="relative mx-auto max-w-xl">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-3 border border-[#1B1712]/20 bg-white px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#1B1712]/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="Search by club"
            className="w-full bg-transparent text-sm placeholder:text-[#1B1712]/40 focus:outline-none"
          />
        </div>
      </form>

      {isFocused && query.trim() && (
        <div className="absolute z-20 mt-1 w-full border border-[#1B1712]/10 bg-white shadow-lg">
          {suggestions.length > 0 ? (
            <ul>
              {suggestions.map((club) => {
                const count = PRODUCTS.filter((p) => p.club === club).length;
                return (
                  <li key={club}>
                    <button
                      onClick={() => handlePick(club)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-[#F3EFE7]"
                    >
                      <span className="flex items-center gap-3">
                        <img
                          src={img(`club-${club}`, 40, 40)}
                          alt=""
                          className="h-6 w-6 rounded-full object-cover"
                        />
                        {club}
                      </span>
                      <span className="text-xs text-[#1B1712]/40">
                        {count} product{count !== 1 ? "s" : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="px-4 py-4 text-sm text-[#1B1712]/60">
              We so far have no{" "}
              <span className="font-medium text-[#1B1712]">"{query}"</span>{" "}
              shirts recorded in the markets of Nairobi. Send us an email at{" "}
              <a
                href="mailto:rahab@secondhalftailor.com"
                className="text-[#C9A96A] underline"
              >
                rahab@secondhalftailor.com
              </a>{" "}
              if you want us to search for it.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
