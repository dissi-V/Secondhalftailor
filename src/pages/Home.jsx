import React from "react";
import Hero from "../components/Hero";
import Triptych from "../components/Triptych";
import Story from "../components/Story";
import Journey from "../components/Journey";
import ProductGrid from "../components/ProductGrid";
import CustomOrderBanner from "../components/CustomOrderBanner";
import Features from "../components/Features";

export default function Home() {
  return (
    <>
      <Hero />
      <Triptych />
      <Story />
      <Journey />
      <ProductGrid limit={12} />
      <CustomOrderBanner />
      <Features />
    </>
  );
}
