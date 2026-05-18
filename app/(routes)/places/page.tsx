import { Search } from "lucide-react";
import { categoryButtons } from "@/data/button";
import PlacesList from "@/components/placesList/PlacesList";
import { places } from "@/data/places";

const Places = () => {
  return (
    <div>
      <div className="pt-24 pb-[48px] max-w-7xl mx-auto px-[20px]">
        <div className="mb-[48px]">
          <h1 className="font-['Geist'] text-[26px] leading-[32px] tracking-[-0.02em] font-[700] md:text-[32px] md:leading-[40px] text-[#012d1d] mb-[8px]">
            Kəşf edilməli Məkanlar
          </h1>
          <p className="font-['Geist'] text-[16px] leading-[24px] font-[400] text-[#414844] max-w-2xl">
            Lənkəranın zəngin təbiətini, qədim tarixini və bənzərsiz
            mədəniyyətini bizim seçilmiş məkanlar siyahısı ilə kəşf edin.
          </p>
        </div>
        <div className="flex flex-col md:grid md:grid-cols-4 gap-[48px]">
          <aside className="md:col-span-1">
            <div className="sticky top-24 space-y-[48px] bg-[#ffffff] p-[48px] rounded-[12px] border border-gray-200/30 shadow-sm">
              <div>
                <h2 className="font-['Geist'] text-[20px] leading-[28px] font-[600] text-[#191c1d] mb-[16px]">
                  Filter Paneli
                </h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#717973] w-5 h-5" />
                  <input
                    className="w-full h-[44px] pl-10 pr-[16px] bg-white border border-[#c1c8c2] rounded-[8px] focus:ring-2 focus:ring-[#006399] focus:outline-none font-['Geist'] text-[14px] leading-[20px] font-[400]"
                    placeholder="Məkan axtar..."
                    type="text"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] text-[#191c1d] mb-[8px]">
                  Kateqoriya
                </h3>
                <div className="space-y-[8px]">
                  {categoryButtons.map((cat, index) => (
                    <label
                      key={index}
                      className="flex items-center gap-[8px] cursor-pointer group"
                    >
                      <input
                        className="w-5 h-5 rounded border-[#c1c8c2] text-[#012d1d] focus:ring-[#012d1d]"
                        type="checkbox"
                      />
                      <span className="font-['Geist'] text-[14px] leading-[20px] font-[400] text-[#414844] group-hover:text-[#012d1d]">
                        {cat.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] text-[#191c1d] mb-[8px]">
                  Reytinq
                </h3>
                <div className="space-y-[8px]">
                  <label className="flex items-center gap-[8px] cursor-pointer">
                    <input
                      className="w-5 h-5 border-[#c1c8c2] text-[#012d1d] focus:ring-[#012d1d]"
                      name="rating"
                      type="radio"
                    />
                    <span className="font-['Geist'] text-[14px] leading-[20px] font-[400] text-[#414844]">
                      4.5+ Ulduz
                    </span>
                  </label>
                  <label className="flex items-center gap-[8px] cursor-pointer">
                    <input
                      className="w-5 h-5 border-[#c1c8c2] text-[#012d1d] focus:ring-[#012d1d]"
                      name="rating"
                      type="radio"
                    />
                    <span className="font-['Geist'] text-[14px] leading-[20px] font-[400] text-[#414844]">
                      4.0+ Ulduz
                    </span>
                  </label>
                </div>
              </div>

              {/* Toggle Admission */}
              <div className="pt-[16px] border-t border-gray-200/30">
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] text-[#191c1d]">
                    Ödənişsiz
                  </span>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input className="sr-only peer" type="checkbox" value="" />
                    <div className="w-11 h-6 bg-[#c1c8c2] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#012d1d]"></div>
                  </div>
                </label>
              </div>

              <button className="w-full bg-[#012d1d] text-white py-[8px] rounded-[8px] font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] hover:bg-[#012d1d]/90 transition-all active:scale-95">
                Filtrləri Tətbiq Et
              </button>
            </div>
          </aside>

          <section className="md:col-span-3">
            <PlacesList items={places} />
          </section>
        </div>
      </div>
    </div>
  );
};

export default Places;
