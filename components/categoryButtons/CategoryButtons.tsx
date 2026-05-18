"use client";
import { useState } from "react";
import FilteredSections from "../filteredSections/FilteredSections";
import { useSearchParams, useRouter } from "next/navigation";
import { categoryButtons } from "@/data/button";

const CategoryButtons = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "hamısı";

  const handleChangleCategory = (slug: string) => {
    slug === "hamisi"
      ? router.push("/")
      : router.push(`/?category=${slug}`);
  };
  

  return (
    <div>
      <div className="px-[20px] mb-[48px] overflow-x-auto max-w-6xl mx-auto">
        <div className="flex gap-[16px] pb-[4px]">
          {categoryButtons.map((button, index) => {
            // Kliklənən düymənin aktiv olub-olmadığını yoxlayırıq
            const isActive = activeCategory === button.slug;

            return (
              <button
                onClick={() => handleChangleCategory(button.slug)}
                key={index}
                className={`px-[24px] py-[8px] rounded-full font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "bg-[#012d1d] text-[#ffffff]" // Aktiv olan düymə
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200" // Passiv olan düymələr
                }`}
              >
                {button.name}
              </button>
            );
          })}
        </div>
      </div>
      {/* Filtrlənmiş bölməyə aktiv state-i ötürürük */}
      <FilteredSections activeCategory={activeCategory} />
    </div>
  );
};

export default CategoryButtons;
