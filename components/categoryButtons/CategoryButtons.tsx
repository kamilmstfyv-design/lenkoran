"use client";
import { useState } from "react";
import FilteredSections from "../filteredSections/FilteredSections";
import { useSearchParams, useRouter } from "next/navigation";

const CategoryButtons = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get("category") || "Hamısı";

  const handleChangleCategory = (categoryName: string) => {
    categoryName === "Hamısı"
      ? router.push("/")
      : router.push(`/?category=${categoryName}`);
  };
  const categoryButtons = [
    { name: "Hamısı" },
    { name: "Tarixi Yerlər" },
    { name: "Təbiət Parkları" },
    { name: "Restoranlar" },
    { name: "Çay Evləri" },
  ];

  return (
    <div>
      <div className="px-[20px] mb-[48px] overflow-x-auto max-w-6xl mx-auto">
        <div className="flex gap-[16px] pb-[4px]">
          {categoryButtons.map((button, index) => {
            // Kliklənən düymənin aktiv olub-olmadığını yoxlayırıq
            const isActive = activeCategory === button.name;

            return (
              <button
                onClick={() => handleChangleCategory(button.name)}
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
