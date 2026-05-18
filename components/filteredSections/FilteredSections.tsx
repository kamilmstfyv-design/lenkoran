import { places } from "@/data/places";
import Link from "next/link";
import PlacesList from "../placesList/PlacesList";

interface FilteredSectionsProps {
  activeCategory: string;
}
const FilteredSections = ({ activeCategory }: FilteredSectionsProps) => {
  const displayCategory =
    activeCategory === "hamısı"
      ? places.slice(0, 4)
      : places.filter((place) => place.categorySlug === activeCategory);
  return (
    <div>
      <div className="px-[20px] mb-[48px] max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-[24px]">
          <div>
            <h2 className="font-['Geist'] text-[24px] leading-[32px] font-[700] text-[#012d1d]">
              {activeCategory}
            </h2>
            <p className="font-['Geist'] text-[12px] leading-[16px] letter-spacing-[0.04em] font-[400] text-gray-500">
              Lənkəranın ən çox ziyarət edilən yerləri
            </p>
          </div>
          <Link
            href={`/places?category=${activeCategory}`}
            className="text-[#416251] font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] hover:underline decoration-[#416251]"
          >
            Hamısına Bax
          </Link>
        </div>
        <PlacesList items={displayCategory} />
      </div>
    </div>
  );
};

export default FilteredSections;
