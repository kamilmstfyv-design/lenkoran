export const places = [
  // --- TARİXİ YERLƏR ---
  {
    id: 1,
    title: "Lənkəran Qalası",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCkMrT0yRRjk9q5p_rtWrfWYy8jQJExy6BclaT6_hxkREymIK-o8LzXcx_LRCXBWgr5NU0rPlANu5EQM9OsA4IeIzzqOXj73Y27KznR6qsrwuhJcZKcRwg-aSDRGCBzSETUk61Nopc4gtNwGnOAtrAGYmnpsXZplP9hHcoJak920QWIsipG3BXTEoGgkqfapkBw9BFNpgTW8_vKr6F5HgGMUTSOgCbHQ-ApRSPJZ1s2YyiaRRjiq3BA2QunObI0a_Z212ioWcfscITb",
    rating: "4.8",
    description: "Tarixi qala divarları və qədim həbsxana binası.",
    location: "Mərkəz, Lənkəran",
    icon: "location_on",
    isFavorite: true,
    categorySlug: "tarixi-yerler",
    categoryName: "Tarixi Yerlər",
  },
  {
    id: 2,
    title: "Dairəvi Qala (Zindan)",
    image:
      "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFqK9fpnAbRIBG4Np6hmXEWocDZMNfODif4ou1Q5bIfj-k6AvvvdeUSlm1Sbord4A_O4tcTAddI9PUMFGPIabqgx3Xv4R2kLpRKQDDK4Yf66x51fLspONR5s_s_cAJDByxX4sg=w289-h312-n-k-no",
    rating: "4.6",
    description: "XVIII əsrə aid tarixi abidə və keçmiş həbsxana.",
    location: "Mərkəz, Lənkəran",
    icon: "location_on",
    isFavorite: false,
    categorySlug: "tarixi-yerler",
    categoryName: "Tarixi Yerlər",
  },
  {
    id: 3,
    title: "Mirəhməd xanın evi",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Palace_of_Mir_Ahmad_khan_6.jpg/960px-Palace_of_Mir_Ahmad_khan_6.jpg",
    rating: "4.9",
    description: "Lənkəranın ilk çoxmərtəbəli və möhtəşəm memarlıq abidəsi.",
    location: "Mərkəz, Lənkəran",
    icon: "location_on",
    isFavorite: true,
    categorySlug: "tarixi-yerler",
    categoryName: "Tarixi Yerlər",
  },

  // --- TƏBİƏT PARKLARI ---
  {
    id: 4,
    title: "Xanbulan Gölü",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA_317a_jBTpwJXQuj6sAbrnIC2n05TAKCCraLRwy6mIvEe77CTam3w5LdG8HCo1eULt_iKGAvbS9sFVVh6EmdAzVCBKj0MRqNv2iXQQ1m9_Ivru8P8xOeFeyfRFuoj_dDFcC2vK8AignuYrKMhKxcoXyAlz7Yx8m5puT92idR4X6X674Wz5IuFiq1U1K1FPdC4aSFk8qEmdz17y4FKElu2FB6TM93UA985DkfOofAxnoIymxfhiH4q8OLkSLAnu2XfMyVtSAPrMsbQ",
    rating: "4.9",
    description: "Hirkan Milli Parkının qəlbində yerləşən təbiət möcüzəsi.",
    location: "Hirkan Milli Parkı",
    icon: "park",
    isFavorite: false,
    categorySlug: "tebiet-parklari",
    categoryName: "Təbiət Parkları",
  },
  {
    id: 5,
    title: "Hirkan Meşələri",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDv9QGYuJknFpCN-1KS9ETjdlwMK928VL0RxZuZJPqOiPoOGXcY7_AbpY1mANWaAWzfrCVyf4qMjiEB7J02vK0QfF9woR7fd9sFliK8UqrgIaKe-i5az4dy3kl1Xt4nzqXfhLPVhaWMEvBVqqqTcFSE7Ptb1TN2U7YFiS6NNF04TXIUnUtgirrjvV-8weGRJ8hr3ISN44Kf1rEZjBKprf8_eUK8B2sXO-7Qqru1DwTRCkD_eYYWihbO5KdrYn9jkvGBwChn2zYRI3KN",
    rating: "4.7",
    description: "YUNESKO Ümumdünya İrsi siyahısına daxil olan relikt meşələr.",
    location: "Lənkəran Dağları",
    icon: "park",
    isFavorite: true,
    categorySlug: "tebiet-parklari",
    categoryName: "Təbiət Parkları",
  },
  {
    id: 6,
    title: "Haftoni İstisu",
    image:
      "data:image/jpeg;base64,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",
    rating: "4.5",
    description: "Müalicəvi əhəmiyyətli termal sular və meşəlik ərazi.",
    location: "Haftoni qəsəbəsi",
    icon: "park",
    isFavorite: false,
    categorySlug: "tebiet-parklari",
    categoryName: "Təbiət Parkları",
  },

  // --- RESTORANLAR ---
  {
    id: 7,
    title: "Xan Lənkəran Restoranı",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy2V8HcqUuQGXM3OTuZ1Jp52SVYBOeE9tFDA&s",
    rating: "5.0",
    description: "Ənənəvi cənub mətbəxi, ləvəngi və xüsusi təamlar.",
    location: "Bakı-Astara yolu",
    icon: "restaurant",
    isFavorite: true,
    categorySlug: "restoranlar",
    categoryName: "Restoranlar",
  },
  {
    id: 8,
    title: "Qala Restoranı",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSLmWv9cE5tPmsT36Qcpjv8JVqa-ptB6NRIw&s",
    rating: "4.6",
    description: "Tarixi mühitdə milli Lənkəran yeməkləri xidməti.",
    location: "Qala xiyabanı",
    icon: "restaurant",
    isFavorite: false,
    categorySlug: "restoranlar",
    categoryName: "Restoranlar",
  },
  {
    id: 9,
    title: "Ləvəngi Evi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDDWSv4nAnZKgDUwMPAjNcHcab-PzxQnoIEcBbRWppp2dfoWm9Vxoq5FnxlUAsFIqOOvSxwiG8_IyxLvz4LvcAPfmM4expwPC1Op1I1m9EEaEDvvGw7Olyd-2FjV313zGcS7NQ9nKit7ICoiA-V35a7RzCgd8NIEzidtVFBP_l7C5LKkcE8CnJIsQDeVLj1jOLGJhPkn8Ht9JI20y0oGdbDEROCte7c7XAOMNsKB1VH_tu9GZq_A4unH-T11rWRvCgeqZaY4D8SJgsn",
    rating: "4.8",
    description: "Balıq və çolpa ləvəngisinin ən məşhur ünvanlarından biri.",
    location: "Mərkəz, Lənkəran",
    icon: "restaurant",
    isFavorite: true,
    categorySlug: "restoranlar",
    categoryName: "Restoranlar",
  },

  // --- ÇAY EVLƏRİ ---
  {
    id: 10,
    title: "Dənizkənarı Samovar",
    image: "https://cdn.touryup.com/i/att/480/lankaran-samovar-tour.jpeg",
    rating: "4.7",
    description: "Xəzər dənizi mənzərəli, kömür samovarı çayı verən məkan.",
    location: "Lənkəran Bulvarı",
    icon: "local_cafe",
    isFavorite: true,
    categorySlug: "cay-evleri",
    categoryName: "Çay Evləri",
  },
  {
    id: 11,
    title: "Mərkəzi Çay Evi",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfoPWHMuRkmCvsRQtp7k4DbfWN-oqEbGOCWQ&s",
    rating: "4.5",
    description: "Lənkəran çayının ənənəvi şirniyyatlarla təqdim edildiyi yer.",
    location: "Şəhər Mərkəzi",
    icon: "local_cafe",
    isFavorite: false,
    categorySlug: "cay-evleri",
    categoryName: "Çay Evləri",
  },
  {
    id: 12,
    title: "Çinaraltı Çay Evi",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnATYNgoaZ1EDysKY25CIdKLOm_Dlcpskhw&s",
    rating: "4.8",
    description: "Qədim çinar ağaclarının kölgəsində sərin çay keyfi.",
    location: "Mərkəzi Park",
    icon: "local_cafe",
    isFavorite: true,
    categorySlug: "cay-evleri",
    categoryName: "Çay Evləri",
  },
];
