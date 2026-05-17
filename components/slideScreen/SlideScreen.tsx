import Image from "next/image";

const slideScreen = () => {
  return (
    <div>
      <div className="px-[20px] mb-[48px] max-w-7xl mx-auto">
        <div className="relative h-[450px] overflow-hidden shadow-sm group rounded-[12px]">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMAT8fEzsVq7_gMOgD2NUGp-cqMS1oTM89Rh_8J1_j8M8i_hJuP-LZtTyTP2xd3U5kICehfo2LudT-VeR5Un_Ta5XUvdk3fHkEH6k1y6HK5EFyDN8N7PGJUd-bklEgOqdfXNNN_RUoGz9ncg7DwuyxmbnTMJcBwo1pTKeXHT_MQs6JdCEloRUqBpykrrE4F7zkIkr8IV0kGIJqDVv1-lBY27k8vq4XQzi-JpHPdyW9v46JHdKOrOu7RVypAw484qGA_UxpdbuVaI6R"
            fill
            alt="Photo about Lenkoran city"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#012d1d]/80 via-[#012d1d]/20 to-transparent flex flex-col justify-end p-[48px]">
            <h1 className="font-['Geist'] text-[32px] leading-[40px] tracking-[-0.02em] font-[700] text-white mb-[16px] w-full">
              Xəzərin Sahilində Yaşıl Cənnəti Kəşf Edin
            </h1>
            <p className="font-['Geist'] text-[18px] leading-[28px] font-[400] text-white/90 mb-[24px] w-full">
              Lənkəranın tarixi qalalarından tutmuş, çay plantasiyalarına qədər
              hər bir guşəsi sizi gözləyir.
            </p>
            <div className="flex gap-[16px]">
              <button className="bg-[#1b4332] text-[#002114] px-[24px] py-[16px] rounded-[8px] font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] active:scale-95 transition-all shadow-lg">
                Kəşfə Başla
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-[24px] py-[16px] rounded-[8px] font-['Geist'] text-[14px] leading-[20px] letter-spacing-[0.01em] font-[500] active:scale-95 transition-all">
                Daha Çox
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default slideScreen;
