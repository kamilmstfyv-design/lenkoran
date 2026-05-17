import { Globe, Share2 } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full py-[48px] bg-[#ffffff] border-t border-gray-200">
      <div className="flex flex-col md:flex-row justify-between items-center px-[20px] gap-[16px] max-w-7xl mx-auto">
        {/* Loqo və Müəllif Hüquqları */}
        <div className="flex flex-col items-center md:items-start gap-[4px]">
          <span className="font-['Geist'] text-[24px] leading-[32px] font-[700] text-[#012d1d]">
            Lankaran Guide
          </span>
          <p className="font-['Geist'] text-[12px] leading-[16px] letter-spacing-[0.04em] font-[400] text-gray-500">
            © 2026 Lankaran Guide. Bütün hüquqlar qorunur.
          </p>
        </div>

        {/* Linklər */}
        <div className="flex gap-[24px]">
          <a
            className="font-['Geist'] text-[12px] leading-[16px] letter-spacing-[0.04em] font-[400] text-gray-500 hover:text-[#012d1d] hover:underline decoration-[#012d1d] transition-all duration-300"
            href="#"
          >
            Məxfilik Siyasəti
          </a>
          <a
            className="font-['Geist'] text-[12px] leading-[16px] letter-spacing-[0.04em] font-[400] text-gray-500 hover:text-[#012d1d] hover:underline decoration-[#012d1d] transition-all duration-300"
            href="#"
          >
            İstifadə Şərtləri
          </a>
          <a
            className="font-['Geist'] text-[12px] leading-[16px] letter-spacing-[0.04em] font-[400] text-gray-500 hover:text-[#012d1d] hover:underline decoration-[#012d1d] transition-all duration-300"
            href="#"
          >
            Əlaqə
          </a>
        </div>

        {/* Sosial Media İkonları */}
        <div className="flex gap-[16px]">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#012d1d] hover:text-white transition-colors cursor-pointer text-gray-600">
            <Globe className="w-[18px] h-[18px]" />
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-[#012d1d] hover:text-white transition-colors cursor-pointer text-gray-600">
            <Share2 className="w-[18px] h-[18px]" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
