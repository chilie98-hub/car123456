import bmwImg from "../assets/bmw.jpg";
import mercImg from "../assets/marc.jpg";

export const premiumCars = [
  {
    id: "p1",
    brand: "BMW",
    model: "X5",
    year: 2022,
    price: 6500000,
    km: 18000,
    fuel: "Diesel",
    transmission: "Automatic",
    ownership: "1st Owner",
    regState: "GJ",
    color: "Black",
    insurance: "Valid",
    engine: "3.0L Turbo Diesel",
    mileage: "13 km/l",

    // ✅ MAIN IMAGE (listing / cards)
    image: bmwImg,

    // ✅ IMAGE GALLERY (detail page)
    images: [
      bmwImg,
      bmwImg,
      bmwImg,
    ],

    // ✅ PREMIUM DESCRIPTION
    description:
      "BMW X5 luxury SUV in pristine condition. Powerful engine, premium interiors, and extremely smooth driving experience.",

    // ✅ INSPECTION REPORT
    inspection: {
      accidentFree: true,
      serviceHistory: true,
      tyres: "85%",
      engineCondition: "Excellent",
      gearboxCondition: "Excellent",
    },

    // ✅ DEALER INFO
    dealer: {
      name: "Elite Luxury Motors",
      phone: "9999999999",
      whatsapp: "919999999999",
      location: "Ahmedabad",
    },

    // ✅ PREMIUM FEATURES
    features: {
      loanAvailable: true,
      exchangeAvailable: true,
      warrantyAvailable: true,
      sunroof: true,
      leatherSeats: true,
    },
  },

  {
    id: "p2",
    brand: "Mercedes",
    model: "C-Class",
    year: 2021,
    price: 5200000,
    km: 22000,
    fuel: "Petrol",
    transmission: "Automatic",
    ownership: "1st Owner",
    regState: "MH",
    color: "White",
    insurance: "Valid",
    engine: "2.0L Turbo Petrol",
    mileage: "14 km/l",

    image: mercImg,

    images: [
      mercImg,
      mercImg,
    ],

    description:
      "Mercedes-Benz C-Class luxury sedan with elegant design and top-notch comfort. Single owner, well maintained.",

    inspection: {
      accidentFree: true,
      serviceHistory: true,
      tyres: "80%",
      engineCondition: "Excellent",
      gearboxCondition: "Smooth",
    },

    dealer: {
      name: "Elite Luxury Motors",
      phone: "9999999999",
      whatsapp: "919999999999",
      location: "Ahmedabad",
    },

    features: {
      loanAvailable: true,
      exchangeAvailable: false,
      warrantyAvailable: true,
      sunroof: false,
      leatherSeats: true,
    },
  },
];
