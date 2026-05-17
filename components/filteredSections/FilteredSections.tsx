import Image from "next/image";
import { Heart } from "lucide-react";
import { Star } from "lucide-react";
import { places } from "@/data/places";
import Link from "next/link";
interface FilteredSectionsProps {
  activeCategory: string;
}
const FilteredSections = ({ activeCategory }: FilteredSectionsProps) => {
  const displayCategory =
    activeCategory === "Hamısı"
      ? places.slice(0, 4)
      : places.filter((place) => place.categoryName === activeCategory);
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
        <div className="grid grid-cols-2 gap-[24px]">
          {displayCategory.map((place) => (
            <div key={place.id} className="group cursor-pointer">
              {/* Şəkil Konteyneri */}
              <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden mb-[16px] border border-gray-200/30">
                <Image
                  src={place.image}
                  alt={place.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Bəyən Düyməsi */}
                <div className="absolute top-[16px] right-[16px] bg-white/90 backdrop-blur-sm p-[4px] rounded-full shadow-md z-10">
                  <span className="material-symbols-outlined text-[#012d1d]">
                    <Heart className="w-6 h-6 text-red-500" />
                  </span>
                </div>
              </div>

              {/* Məlumat Sahəsi */}
              <div className="px-[4px]">
                <div className="flex justify-between items-start mb-[4px]">
                  <h3 className="font-['Geist'] text-[16px] leading-[24px] font-[700] text-gray-900">
                    {place.title}
                  </h3>
                  <div className="flex items-center gap-[4px]">
                    <span
                      className="material-symbols-outlined text-amber-500 text-[18px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      <Star className="w-5 h-5 text-amber-500 fill-current" />
                    </span>
                    <span className="font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] text-gray-900">
                      {place.rating}
                    </span>
                  </div>
                </div>
                <p className="font-['Geist'] text-[12px] leading-[16px] letter-spacing-[0.04em] font-[400] text-gray-500 mb-[16px]">
                  {place.description}
                </p>
                <div className="flex items-center gap-[4px] text-gray-500">
                  <span className="material-symbols-outlined text-[18px]">
                    {place.icon}
                  </span>
                  <span className="font-['Geist'] text-[11px] leading-[16px] letter-spacing-[0.05em] font-[500]">
                    {place.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilteredSections;
