import React from "react";
import { ShoppingBag } from "lucide-react";

const WC_URL = import.meta.env.VITE_WC_URL;

/**
 * BuyButton
 * Sends the customer to the WooCommerce checkout (on the cms domain)
 * with this product already added to the cart.
 *
 * It's a normal <a> link, not a React Router <Link>, because the
 * checkout lives on a different domain from the React site.
 */
export default function BuyButton({ product }) {
  // Each piece is one of one, so once it sells WooCommerce marks it out of stock
  if (product.isInStock === false) {
    return (
      <span className="inline-block border border-[#1B1712]/20 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1B1712]/40">
        Sold
      </span>
    );
  }

  // No price set, or otherwise not purchasable: show nothing rather than a broken button
  if (product.isPurchasable === false) return null;

  const href = `${WC_URL}/checkout/?add-to-cart=${product.id}`;

  return (
    <a
      href={href}
      className="inline-flex w-fit items-center gap-2 bg-[#C9A96A] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#15100c] transition hover:bg-[#dab97e]"
    >
      <ShoppingBag className="h-3.5 w-3.5" />
      Buy this piece
    </a>
  );
}