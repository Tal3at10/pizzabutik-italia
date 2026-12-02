// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "pizzabutik-italia",
  "brandName": "Pizzabutik Italia",
  "brandShort": "Pizzabutik Italia",
  "city": "Eskilstuna",
  "address": "Carlavägen 28",
  "zipCity": "633 51 Eskilstuna",
  "phone": "016-14 80 00",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "I ugnen",
  "weekData": [
    {
      "day": "Mån",
      "rev": 7800,
      "ord": 34
    },
    {
      "day": "Tis",
      "rev": 8600,
      "ord": 38
    },
    {
      "day": "Ons",
      "rev": 9400,
      "ord": 41
    },
    {
      "day": "Tor",
      "rev": 10200,
      "ord": 45
    },
    {
      "day": "Fre",
      "rev": 16900,
      "ord": 72
    },
    {
      "day": "Lör",
      "rev": 18400,
      "ord": 78
    },
    {
      "day": "Sön",
      "rev": 13500,
      "ord": 59
    }
  ],
  "baseBestSellers": [
    {
      "name": "6. Capricciosa",
      "cat": "Klassiska Pizzor",
      "img": "assets/images/pizza-gourmet.jpg",
      "sold": 142,
      "rev": 18460
    },
    {
      "name": "2. Vesuvio",
      "cat": "Klassiska Pizzor",
      "img": "assets/images/pizza-mozz.jpg",
      "sold": 118,
      "rev": 15340
    },
    {
      "name": "Kebabpizza Special",
      "cat": "Oxfilé & Specialpizzor",
      "img": "assets/images/pizza-kebab.jpg",
      "sold": 96,
      "rev": 13440
    },
    {
      "name": "Kebabtallrik",
      "cat": "Kebab & Rullar",
      "img": "assets/images/kebabtallrik.jpg",
      "sold": 89,
      "rev": 12015
    },
    {
      "name": "16. Quattro Stagioni",
      "cat": "Klassiska Pizzor",
      "img": "assets/images/pizza-artisan.jpg",
      "sold": 74,
      "rev": 10360
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–13:30",
      "label": "Lunch",
      "orders": 24,
      "pct": 44
    },
    {
      "hour": "16:30–18:00",
      "label": "Familjemiddag",
      "orders": 41,
      "pct": 76
    },
    {
      "hour": "18:00–20:00",
      "label": "Kvällsrush",
      "orders": 54,
      "pct": 100
    }
  ],
  "defaultSettings": {
    "name": "Pizzabutik Italia",
    "address": "Carlavägen 28",
    "zipCity": "633 51 Eskilstuna",
    "phone": "016-14 80 00",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "15–20 min",
    "orderType": "Avhämtning · Carlavägen 28",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Pizzabutik Italia! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Carlavägen 28, Eskilstuna. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Fredrik Holm",
      "phone": "070-519 42 10",
      "tid": "17:50",
      "pickupTime": "18:10",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 265,
      "status": "new",
      "elapsedSec": 85,
      "note": "Dela pizzan i 6 bitar",
      "items": [
        {
          "qty": 1,
          "name": "6. Capricciosa",
          "price": 130,
          "mods": [
            "Normal storlek"
          ]
        },
        {
          "qty": 1,
          "name": "Kebabtallrik",
          "price": 135,
          "mods": [
            "Blandad sås (mild + stark)"
          ]
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Emma Söderberg",
      "phone": "072-891 10 33",
      "tid": "17:42",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 140,
      "status": "cooking",
      "elapsedSec": 390,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "16. Quattro Stagioni",
          "price": 140,
          "mods": [
            "Normal storlek"
          ]
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag–Torsdag",
      "time": "11:00–20:00",
      "note": "Vinteröppettider"
    },
    {
      "day": "Fredag",
      "time": "11:00–21:00",
      "note": ""
    },
    {
      "day": "Lördag",
      "time": "12:00–21:00",
      "note": ""
    },
    {
      "day": "Söndag",
      "time": "12:00–20:00",
      "note": ""
    }
  ],
  "defaultCatering": [
    {
      "title": "Eskilstuna Fotboll P14 — Familjepizzor",
      "meta": "19 dec · 30 personer · Vilsta",
      "phone": "073-661 20 99",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "klassiska-pizzor",
    "label": "Klassiska Pizzor",
    "desc": "Våra tidlösa pizzor sedan 1980 – inkl. tomatsås & ost.",
    "optGroup": "italia_pizza",
    "items": [
      {
        "id": "normala-1-marguerita",
        "name": "1. Marguerita",
        "price": 125,
        "desc": "Tomatsås, ost",
        "img": "assets/images/pizza-margherita.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-2-vesuvio",
        "name": "2. Vesuvio",
        "price": 130,
        "desc": "Skinka",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-3-funghi",
        "name": "3. Funghi",
        "price": 130,
        "desc": "Färska champinjoner",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-4-babylon",
        "name": "4. Babylon",
        "price": 130,
        "desc": "Ungersk salami, peperoni, oliver",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-5-rosella",
        "name": "5. Rosella",
        "price": 130,
        "desc": "Salami, ananas",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-6-capricciosa",
        "name": "6. Capricciosa",
        "price": 130,
        "desc": "Skinka, färska champinjoner",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-7-padrino",
        "name": "7. Padrino",
        "price": 130,
        "desc": "Färska champinjoner, räkor",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-8-bolognese",
        "name": "8. Bolognese",
        "price": 130,
        "desc": "Köttfärs, svartpeppar",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-9-italia",
        "name": "9. Italia",
        "price": 135,
        "desc": "Skinka, räkor",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-10-butanaza",
        "name": "10. Butanaza",
        "price": 130,
        "desc": "Ungersk salami, lök, svartpeppar",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-11-frutti-de-maire",
        "name": "11. Frutti de Maire",
        "price": 135,
        "desc": "Räkor, musslor",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-12-opera",
        "name": "12. Opera",
        "price": 130,
        "desc": "Skinka, tonfisk",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-13-calzone-inbakad",
        "name": "13. Calzone (inbakad)",
        "price": 130,
        "desc": "Skinka",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-14-altonno",
        "name": "14. Altonno",
        "price": 130,
        "desc": "Tonfisk, lök",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-15-pescatore",
        "name": "15. Pescatore",
        "price": 140,
        "desc": "Musslor, tonfisk, räkor",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-16-quattro-stagioni",
        "name": "16. Quattro Stagioni",
        "price": 140,
        "desc": "Skinka, champinjoner, räkor, musslor, kronärtskockshjärta",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-17-verona",
        "name": "17. Verona",
        "price": 130,
        "desc": "Skinka, lök",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-18-vegetarian",
        "name": "18. Vegetarian",
        "price": 135,
        "desc": "Champinjoner, oliver, paprika, lök, kronärtskockshjärta",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-19-calzone-special-inbakad",
        "name": "19. Calzone Special (inbakad)",
        "price": 135,
        "desc": "Skinka, räkor",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-20-enlil",
        "name": "20. Enlil",
        "price": 130,
        "desc": "Färska champinjoner, tonfisk",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-21-apollo",
        "name": "21. Apollo",
        "price": 130,
        "desc": "Skinka, kronärtskockshjärta",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-22-bananpizza",
        "name": "22. Bananpizza",
        "price": 135,
        "desc": "Skinka, banan, ananas, curry",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-23-zuppepe",
        "name": "23. Zuppepe",
        "price": 135,
        "desc": "Köttfärs, ägg, svartpeppar",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-24-hawai",
        "name": "24. Hawai",
        "price": 130,
        "desc": "Skinka, ananas",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-25-americana",
        "name": "25. Americana",
        "price": 135,
        "desc": "Bacon, lök, rödpeppar",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-26-tigris",
        "name": "26. Tigris",
        "price": 140,
        "desc": "Ungersk salami, köttfärs, lök, svartpeppar",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-27-eufrat",
        "name": "27. Eufrat",
        "price": 140,
        "desc": "Skinka, köttfärs, lök, svartpeppar",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-28-izla",
        "name": "28. Izla",
        "price": 140,
        "desc": "Champinjoner, köttfärs, lök, svartpeppar",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "normala-29-disco-dubbel-inbakad",
        "name": "29. Disco (dubbel inbakad)",
        "price": 155,
        "desc": "Skinka, räkor",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "barn-1-bamse",
        "name": "1. Bamse",
        "price": 115,
        "desc": "Tomatsås, ost",
        "img": "assets/images/pizza-margherita.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "barn-2-tom-jerry",
        "name": "2. Tom & Jerry",
        "price": 115,
        "desc": "Tomatsås, ost, skinka",
        "img": "assets/images/pizza-margherita.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "barn-3-mickey-mouse",
        "name": "3. Mickey Mouse",
        "price": 115,
        "desc": "Tomatsås, ost, köttfärs",
        "img": "assets/images/pizza-margherita.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "barn-4-nalle-puh",
        "name": "4. Nalle Puh",
        "price": 115,
        "desc": "Tomatsås, ost, skinka, ananas",
        "img": "assets/images/pizza-margherita.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "barn-5-nasse",
        "name": "5. Nasse",
        "price": 115,
        "desc": "Salami, ananas",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      }
    ]
  },
  {
    "id": "special-oxfile",
    "label": "Oxfilé & Specialpizzor",
    "desc": "Kebabpizzor, mexikanska, kyckling-, fläskfilé- & oxfilépizzor.",
    "optGroup": "italia_pizza",
    "items": [
      {
        "id": "oxfile-30-supperspecial",
        "name": "30. Supperspecial",
        "price": 160,
        "desc": "Oxfilé, skinka, ägg, lök",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "oxfile-31-georgespecial",
        "name": "31. Georgespecial",
        "price": 160,
        "desc": "Oxfilé, kronärtskockshjärta, lök, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "oxfile-32-mexicana",
        "name": "32. Mexicana",
        "price": 160,
        "desc": "Oxfilé, champinjoner, lök, färska tomater, bearnaisesås",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "oxfile-33-oxfilepizza-halvinbakad",
        "name": "33. Oxfilépizza (halvinbakad)",
        "price": 150,
        "desc": "Ej tomatsås. Ost, oxfilé, peperoni, färsk tomat, bearnaisesås",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-34-big-ben",
        "name": "34. Big Ben",
        "price": 140,
        "desc": "Skinka, räkor, gorgonzola",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-35-miami",
        "name": "35. Miami",
        "price": 140,
        "desc": "Salami, bacon, lök",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-36-adelostpizza",
        "name": "36. Ädelostpizza",
        "price": 140,
        "desc": "Köttfärs, färsk tomat, lök, ädelost, svartpeppar",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-37-la-bella",
        "name": "37. La Bella",
        "price": 140,
        "desc": "Skinka, ungersk salami, vitlökssås",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-43-paradis-halvinbakad",
        "name": "43. Paradis (halvinbakad)",
        "price": 160,
        "desc": "Oxfilé, sparris, lök, bearnaisesås",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-44-belinda-halvinbakad",
        "name": "44. Belinda (halvinbakad)",
        "price": 160,
        "desc": "Oxfilé, paprika, lök, bearnaisesås",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-45-kantarell",
        "name": "45. Kantarell",
        "price": 160,
        "desc": "Oxfilé, kantarell, färska tomater, bearnaisesås",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-46-ubat",
        "name": "46. Ubåt",
        "price": 160,
        "desc": "Oxfilé, champinjoner, räkor, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-47-de-lux",
        "name": "47. De Lux",
        "price": 160,
        "desc": "Oxfilé, purjolök, paprika, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-48-bob-s",
        "name": "48. Bob's",
        "price": 160,
        "desc": "Oxfilé, ädelost, färska tomater, lök, bearnaisesås",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "special-49-sabina",
        "name": "49. Sabina",
        "price": 160,
        "desc": "Gorgonzola, oxfilé, champinjoner, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "mexikanska-38-mexiko",
        "name": "38. Mexiko",
        "price": 145,
        "desc": "Köttfärs, taco-kryddmix, vitlök, lök, tacosås, jalapeño",
        "img": "assets/images/pizza-mex.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "mexikanska-39-azteka",
        "name": "39. Azteka",
        "price": 140,
        "desc": "Skinka, taco-kryddmix, tacosås, jalapeño",
        "img": "assets/images/pizza-mex.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "mexikanska-40-acapulco",
        "name": "40. Acapulco",
        "price": 160,
        "desc": "Oxfilé, champinjoner, jalapeño, lök, tacosås, taco-kryddmix, vitlök",
        "img": "assets/images/pizza-mex.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "kyckling-41-kycklingpizza",
        "name": "41. Kycklingpizza",
        "price": 150,
        "desc": "Skinka, ananas, banan, kyckling, curry",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "kyckling-42-pollo",
        "name": "42. Pollo",
        "price": 150,
        "desc": "Champinjoner, kyckling, lök, curry",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "kyckling-50-stark-kyckling",
        "name": "50. Stark Kyckling",
        "price": 150,
        "desc": "Färska tomater, kyckling, jalapeño, tabasco, lök",
        "img": "assets/images/pizza-mex.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "kyckling-51-indiana",
        "name": "51. Indiana",
        "price": 150,
        "desc": "Kyckling, purjolök, champinjoner, curry",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "kyckling-52-colorado",
        "name": "52. Colorado",
        "price": 160,
        "desc": "Kyckling, oxfilé, purjolök, paprika, bearnaisesås",
        "img": "assets/images/pizza-gourmet.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "blandade-53-gorgonzola",
        "name": "53. Gorgonzola",
        "price": 140,
        "desc": "Skinka, gorgonzola",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "blandade-54-primavera",
        "name": "54. Primavera",
        "price": 140,
        "desc": "Bacon, ägg, champinjoner, lök",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "blandade-55-bella",
        "name": "55. Bella",
        "price": 140,
        "desc": "Bacon, köttfärs, peperoni",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "blandade-56-romana",
        "name": "56. Romana",
        "price": 140,
        "desc": "Köttfärs, räkor, peperoni",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-57-black-white",
        "name": "57. Black & White",
        "price": 160,
        "desc": "Fläskfilé, oxfilé, champinjoner, lök, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-58-swedish-pork",
        "name": "58. Swedish Pork",
        "price": 155,
        "desc": "Fläskfilé, purjolök, färska tomater, sparris, bearnaisesås",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-59-greece-pork",
        "name": "59. Greece Pork",
        "price": 155,
        "desc": "Fläskfilé, fårost, paprika, lök, bearnaisesås",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-60-florida",
        "name": "60. Florida",
        "price": 155,
        "desc": "Fläskfilé, champinjoner, purjolök, räkor, bearnaisesås",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-61-arizona",
        "name": "61. Arizona",
        "price": 155,
        "desc": "Fläskfilé, ädelost, färska tomater, lök, bearnaisesås",
        "img": "assets/images/pizza-artisan.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-62-new-mexico",
        "name": "62. New Mexico",
        "price": 155,
        "desc": "Fläskfilé, gorgonzola, färska tomater, lök, bearnaisesås",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "flaskfile-63-flaskfile-halvinbakad",
        "name": "63. Fläskfilé (halvinbakad)",
        "price": 150,
        "desc": "Ej tomatsås. Ost, fläskfilé, peperoni, färsk tomat, bearnaisesås",
        "img": "assets/images/calzone.jpg",
        "optGroup": "italia_pizza"
      }
    ]
  },
  {
    "id": "italienska-familj",
    "label": "Italienska & Familjpizzor",
    "desc": "Mozzarellapizzor samt rejäla familjepizzor till hela gänget.",
    "optGroup": "italia_pizza",
    "items": [
      {
        "id": "italienska-64-milano",
        "name": "64. Milano",
        "price": 160,
        "desc": "Mozzarella, kyckling, champinjoner, räkor, sweet chili",
        "img": "assets/images/pizza-mex.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "italienska-65-athena",
        "name": "65. Athena",
        "price": 160,
        "desc": "Mozzarella, fårost, oliver, lök, peperoni, vitsås",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "italienska-66-laguna",
        "name": "66. Laguna",
        "price": 160,
        "desc": "Mozzarella, oxfilé, paprika, champinjoner, ruccola, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "italienska-67-palermo",
        "name": "67. Palermo",
        "price": 160,
        "desc": "Mozzarella, fläskfilé, räkor, champinjoner, ruccola, bearnaisesås",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "italienska-68-tropicana",
        "name": "68. Tropicana",
        "price": 160,
        "desc": "Mozzarella, parmaskinka, salami, gorgonzola, olivolja, paprika, svartpeppar",
        "img": "assets/images/pizza-diavola.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "italienska-69-lambada",
        "name": "69. Lambada",
        "price": 160,
        "desc": "Mozzarella, parmaskinka, salami, lök, ägg, jalapeño, kronärtskockshjärta",
        "img": "assets/images/pizza-mex.jpg",
        "optGroup": "italia_pizza"
      },
      {
        "id": "familj-normal-familjpizza-nr-1-21",
        "name": "Normal familjpizza (nr 1–21)",
        "price": 330,
        "desc": "",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "drink"
      },
      {
        "id": "familj-normal-familjpizza-nr-22-28",
        "name": "Normal familjpizza (nr 22–28)",
        "price": 350,
        "desc": "",
        "img": "assets/images/pizza-slice.jpg",
        "optGroup": "drink"
      },
      {
        "id": "familj-special-familjpizza-nr-35-37-53-56",
        "name": "Special familjpizza (nr 35–37, 53–56)",
        "price": 350,
        "desc": "",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "drink"
      },
      {
        "id": "familj-flaskfile-familjpizza",
        "name": "Fläskfilé familjpizza",
        "price": 370,
        "desc": "",
        "img": "assets/images/pizza-classic.jpg",
        "optGroup": "drink"
      },
      {
        "id": "familj-kebab-familjpizza",
        "name": "Kebab familjpizza",
        "price": 380,
        "desc": "",
        "img": "assets/images/pizza-kebab.jpg",
        "optGroup": "drink"
      },
      {
        "id": "familj-kyckling-familjpizza",
        "name": "Kyckling familjpizza",
        "price": 380,
        "desc": "",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "drink"
      },
      {
        "id": "familj-oxfile-familjpizza",
        "name": "Oxfilé familjpizza",
        "price": 390,
        "desc": "",
        "img": "assets/images/pizza-mozz.jpg",
        "optGroup": "drink"
      }
    ]
  },
  {
    "id": "kebab-rullar-falafel",
    "label": "Kebab, Gyros, Rullar & Falafel",
    "desc": "Serveras med färska grönsaker och husets såser.",
    "optGroup": "kebab",
    "items": [
      {
        "id": "kebab-kebabpizza",
        "name": "Kebabpizza",
        "price": 140,
        "desc": "Ej isbergsallad & lök",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-aleppo-special",
        "name": "Aleppo Special",
        "price": 150,
        "desc": "Kebab, champinjoner, isbergsallad, lök",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kyckling-kebabpizza",
        "name": "Kyckling-kebabpizza",
        "price": 160,
        "desc": "Isbergsallad (ej lök)",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-gyrospizza",
        "name": "Gyrospizza",
        "price": 140,
        "desc": "",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-gyrostallrik",
        "name": "Gyrostallrik",
        "price": 140,
        "desc": "Inkl. dricka 33 cl",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-vikingkebab",
        "name": "Vikingkebab",
        "price": 140,
        "desc": "",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kebab-kycklingsallad",
        "name": "Kebab- / kycklingsallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kebab-kycklingsallad",
        "name": "Kebab- & kycklingsallad",
        "price": 145,
        "desc": "",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-husets-sallad",
        "name": "Husets sallad",
        "price": 145,
        "desc": "Kebab, skinka",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-specialrulle",
        "name": "Specialrulle",
        "price": 145,
        "desc": "Kyckling, kebab",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kebabtallrik",
        "name": "Kebabtallrik",
        "price": 135,
        "desc": "Strips/ris samt dricka 33 cl",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kyckling-kebabtallrik",
        "name": "Kyckling-kebabtallrik",
        "price": 150,
        "desc": "Strips/ris samt dricka 33 cl",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kycklingtallrik",
        "name": "Kycklingtallrik",
        "price": 140,
        "desc": "Strips/ris samt dricka 33 cl",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-husets-rulle",
        "name": "Husets rulle",
        "price": 135,
        "desc": "Kebab, skinka",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kycklingrulle",
        "name": "Kycklingrulle",
        "price": 140,
        "desc": "",
        "img": "assets/images/kebabtallrik.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kyckling-med-brod",
        "name": "Kyckling med bröd",
        "price": 110,
        "desc": "",
        "img": "assets/images/kebab-brod.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "kebab-kebab-med-brod",
        "name": "Kebab med bröd",
        "price": 110,
        "desc": "",
        "img": "assets/images/kebab-brod.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-farostrulle",
        "name": "Fårostrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-vegetarisk-rulle",
        "name": "Vegetarisk rulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-kebabrulle",
        "name": "Kebabrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-gyrosrulle",
        "name": "Gyrosrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/gyrosrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-specialrulle-v2",
        "name": "Specialrulle",
        "price": 145,
        "desc": "Kebab & kyckling",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-rakrulle",
        "name": "Räkrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-tonfiskrulle",
        "name": "Tonfiskrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-skinkrulle",
        "name": "Skinkrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-kycklingrulle-v2",
        "name": "Kycklingrulle",
        "price": 140,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "rullar-husets-rulle-v2",
        "name": "Husets rulle",
        "price": 135,
        "desc": "",
        "img": "assets/images/kebabrulle.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "falafel-falafel-m-ris-strips-dricka-33-cl",
        "name": "Falafel m. ris/strips & dricka 33 cl",
        "price": 135,
        "desc": "",
        "img": "assets/images/falafel.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "falafel-falafel-m-brod",
        "name": "Falafel m. bröd",
        "price": 110,
        "desc": "",
        "img": "assets/images/falafel.jpg",
        "optGroup": "kebab"
      },
      {
        "id": "falafel-falafelrulle",
        "name": "Falafelrulle",
        "price": 130,
        "desc": "",
        "img": "assets/images/falafel.jpg",
        "optGroup": "kebab"
      }
    ]
  },
  {
    "id": "sallad-grill-burgare",
    "label": "Sallader, Burgare & Grill",
    "desc": "Matiga sallader, hamburgarmeny, schnitzel och grillrätter.",
    "optGroup": "sallad",
    "items": [
      {
        "id": "sallader-kebabsallad",
        "name": "Kebabsallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-kycklingsallad",
        "name": "Kycklingsallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-gyrossallad",
        "name": "Gyrossallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-kyckling-kebabsallad",
        "name": "Kyckling- & kebabsallad",
        "price": 145,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-husets-sallad",
        "name": "Husets sallad",
        "price": 145,
        "desc": "Kebab, skinka",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-vastkustsallad",
        "name": "Västkustsallad",
        "price": 135,
        "desc": "Räkor, musslor, champinjoner",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-ost-skinksallad",
        "name": "Ost & skinksallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-raksallad",
        "name": "Räksallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-tonfisksallad",
        "name": "Tonfisksallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-falafelsallad",
        "name": "Falafelsallad",
        "price": 135,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-greksallad",
        "name": "Greksallad",
        "price": 135,
        "desc": "Svarta oliver, tzatziki",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-vegetarisk-sallad",
        "name": "Vegetarisk sallad",
        "price": 135,
        "desc": "Tomat, gurka, lök, paprika, champinjoner, oliver, dressing, bröd",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "sallader-mozzarellasallad",
        "name": "Mozzarellasallad",
        "price": 135,
        "desc": "Tomat, gurka, mozzarella, parmaskinka, lök, paprika",
        "img": "assets/images/sallad.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "hamburgare-hamburgare-90-g-m-brod",
        "name": "Hamburgare 90 g (m. bröd)",
        "price": 95,
        "desc": "",
        "img": "assets/images/burger-meal.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "hamburgare-hamburgare-90-g-m-strips",
        "name": "Hamburgare 90 g (m. strips)",
        "price": 110,
        "desc": "",
        "img": "assets/images/burger-meal.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "hamburgare-hamburgare-150-g-m-brod",
        "name": "Hamburgare 150 g (m. bröd)",
        "price": 105,
        "desc": "",
        "img": "assets/images/burger-meal.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "hamburgare-hamburgare-150-g-m-strips",
        "name": "Hamburgare 150 g (m. strips)",
        "price": 115,
        "desc": "",
        "img": "assets/images/burger-meal.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "hamburgare-hamburgare-180-g-m-brod",
        "name": "Hamburgare 180 g (m. bröd)",
        "price": 110,
        "desc": "",
        "img": "assets/images/burger-meal.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "hamburgare-hamburgare-180-g-m-strips",
        "name": "Hamburgare 180 g (m. strips)",
        "price": 120,
        "desc": "",
        "img": "assets/images/burger-meal.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "grill-schnitzel",
        "name": "Schnitzel",
        "price": 130,
        "desc": "",
        "img": "assets/images/schnitzel.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "grill-fish-chips",
        "name": "Fish & Chips",
        "price": 135,
        "desc": "",
        "img": "assets/images/schnitzel.jpg",
        "optGroup": "sallad"
      },
      {
        "id": "grill-chicken-nuggets",
        "name": "Chicken Nuggets",
        "price": 130,
        "desc": "",
        "img": "assets/images/schnitzel.jpg",
        "optGroup": "sallad"
      }
    ]
  },
  {
    "id": "tillbehor-dryck",
    "label": "Tillbehör & Dryck",
    "desc": "Såser, pommes, vitlöksbröd och kyld dryck.",
    "optGroup": "drink",
    "items": [
      {
        "id": "extra-strips-liten",
        "name": "Strips liten",
        "price": 40,
        "desc": "",
        "img": "assets/images/pommes.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-strips-mellan",
        "name": "Strips mellan",
        "price": 45,
        "desc": "",
        "img": "assets/images/pommes.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-strips-stor",
        "name": "Strips stor",
        "price": 50,
        "desc": "",
        "img": "assets/images/pommes.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-glutenfri-botten",
        "name": "Glutenfri botten",
        "price": 40,
        "desc": "",
        "img": "assets/images/pizza-margherita.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-extra-sas",
        "name": "Extra sås",
        "price": 15,
        "desc": "",
        "img": "assets/images/dips.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-extra-ost",
        "name": "Extra ost",
        "price": 20,
        "desc": "",
        "img": "assets/images/dips.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-extra-fyllning",
        "name": "Extra fyllning",
        "price": 35,
        "desc": "",
        "img": "assets/images/dips.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-extra-kott",
        "name": "Extra kött",
        "price": 30,
        "desc": "",
        "img": "assets/images/dips.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-extra-gronsaker",
        "name": "Extra grönsaker",
        "price": 15,
        "desc": "",
        "img": "assets/images/dips.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-farskt-brod",
        "name": "Färskt bröd",
        "price": 30,
        "desc": "",
        "img": "assets/images/garlicbread.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-farskt-vitloksbrod",
        "name": "Färskt vitlöksbröd",
        "price": 60,
        "desc": "",
        "img": "assets/images/garlicbread.jpg",
        "optGroup": "drink"
      },
      {
        "id": "extra-pizzasallad",
        "name": "Pizzasallad",
        "price": 15,
        "desc": "",
        "img": "assets/images/sallad.jpg",
        "optGroup": "drink"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "italia_pizza": [
    {
      "label": "Storlek & Botten",
      "type": "radio",
      "choices": [
        {
          "label": "Normal storlek",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Familjepizza",
          "price": 160
        },
        {
          "label": "Glutenfri botten",
          "price": 25
        }
      ]
    },
    {
      "label": "Extra tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Vitlökssås i bägare",
          "price": 15
        },
        {
          "label": "Bearnaisesås",
          "price": 15
        },
        {
          "label": "Kebabsås mild / stark",
          "price": 15
        },
        {
          "label": "Extra mozzarellaost",
          "price": 20
        },
        {
          "label": "Pizzasallad",
          "price": 20
        }
      ]
    }
  ],
  "kebab": [
    {
      "label": "Val av sås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild sås",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Blandad sås (mild + stark)",
          "price": 0
        },
        {
          "label": "Vitlökssås",
          "price": 0
        },
        {
          "label": "Stark sås",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Fårost / fetaost",
          "price": 15
        },
        {
          "label": "Extra kött",
          "price": 30
        },
        {
          "label": "Peperoni & feferoni extra",
          "price": 10
        }
      ]
    }
  ],
  "sallad": [
    {
      "label": "Välj dressing (ingår)",
      "type": "radio",
      "choices": [
        {
          "label": "Vitlöksdressing",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Kebabsås mild",
          "price": 0
        },
        {
          "label": "Rhode Island",
          "price": 0
        },
        {
          "label": "Olivolja & vinäger",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Nybakat bröd (extra)",
          "price": 15
        },
        {
          "label": "Fetaost",
          "price": 15
        }
      ]
    }
  ],
  "drink": [
    {
      "label": "Servering",
      "type": "radio",
      "choices": [
        {
          "label": "Kylskåpskall",
          "price": 0,
          "includedLabel": "Standard"
        }
      ]
    }
  ]
};
