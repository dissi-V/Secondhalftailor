import React from "react";
import Story from "../components/Story";
import Journey from "../components/Journey";
import { img } from "../data/products";

export default function OurStory() {
  return (
    <div>
      <div className="aspect-[21/9] w-full overflow-hidden bg-[#eee]">
        <img
          src={img("rahab-portrait", 1600, 700)}
          alt="Rahab Musungu"
          className="h-full w-full object-cover"
        />
      </div>
      <Story />
      <Journey />
    </div>
  );
}
