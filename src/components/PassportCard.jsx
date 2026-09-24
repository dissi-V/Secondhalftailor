import React from "react";
import { Globe2, Shirt, User, Layers } from "lucide-react";

function PassportRow({ icon: Icon, label, value }) {
  if (!value) return null;
  return (
    <div className="flex items-start gap-2 py-2">
      <Icon
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B1712]/40"
        strokeWidth={1.5}
      />
      <div>
        <p className="text-[10px] uppercase tracking-wide text-[#1B1712]/40">
          {label}
        </p>
        <p className="text-xs font-medium text-[#1B1712]">{value}</p>
      </div>
    </div>
  );
}

export default function PassportCard({ product }) {
  const objectNo = `#${String(product.id).padStart(4, "0")}`;

  // Try product.image first (direct URL set by mapProduct),
  // then fall back to first item in the images array,
  // then null if neither exists
  const passportImage =
    product.image ||
    (product.images && product.images.length > 0 ? product.images[0] : null);

  return (
    <div className="border border-[#1B1712]/15 bg-[#FAF7F2] p-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A96A]">
            Passport
          </p>
          <p className="mt-0.5 text-[10px] uppercase tracking-wide text-[#1B1712]/40">
            Object No. {objectNo}
          </p>
        </div>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#1B1712]/20 text-center">
          <Globe2 className="h-5 w-5 text-[#1B1712]/30" strokeWidth={1.2} />
        </div>
      </div>

      {/* Passport photo */}
      <div className="mt-4 aspect-4/5 w-full overflow-hidden rounded-sm bg-[#eee]">
        {passportImage ? (
          <img
            src={passportImage}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-[#1B1712]/30">
            No image uploaded
          </div>
        )}
      </div>

      {/* Data rows */}
      <div className="mt-4 divide-y divide-[#1B1712]/10 border-t border-[#1B1712]/10">
        <PassportRow
          icon={Layers}
          label="Title"
          value={product.name}
        />
        <PassportRow
          icon={Shirt}
          label="Original Object"
          value={product.club ? `Authentic ${product.club} football shirt` : null}
        />
        <PassportRow
          icon={User}
          label="Designer"
          value="Rahab Musungu"
        />
        <PassportRow
          icon={Layers}
          label="Edition"
          value="1 of 1"
        />
      </div>

      {/* Signature */}
      <div className="mt-4 border-t border-[#1B1712]/10 pt-4">
        <p className="font-serif text-lg italic text-[#1B1712]/70">
          Rahab Musungu
        </p>
        <p className="mt-2 text-[10px] uppercase tracking-wide text-[#C9A96A]">
          Every piece has a story. This is its passport.
        </p>
      </div>
    </div>
  );
}