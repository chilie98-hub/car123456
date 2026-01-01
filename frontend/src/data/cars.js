import { CAR_IMAGES } from "./assets";

export const cars = [
  {
    id: 1,
    brand: "Hyundai",
    model: "i20 Magna",
    year: 2017,
    price: 435000,
    km: 65000,
    fuel: "Petrol",
    transmission: "Manual",
    ownership: "1st Owner",
    regState: "GJ-01",
    color: "White",
    insurance: "Valid",
    engine: "1.2L Petrol",
    mileage: "18 km/l",

    // ✅ MAIN IMAGE (for car cards / listing)
    image: CAR_IMAGES.car1,

    // ✅ IMAGE GALLERY (for car details page)
    images: [
      CAR_IMAGES.car1,
      CAR_IMAGES.car1,
      CAR_IMAGES.car1,
    ],

    // ✅ DESCRIPTION
    description:
      "Well maintained Hyundai i20 Magna in excellent condition. Smooth engine, clean interior and ideal for daily city use.",

    // ✅ INSPECTION REPORT
    inspection: {
      accidentFree: true,
      serviceHistory: true,
      tyres: "75%",
      engineCondition: "Good",
      gearboxCondition: "Smooth",
    },

    // ✅ DEALER INFO
    dealer: {
      name: "Prime Auto Deals",
      phone: "9999999999",
      whatsapp: "919999999999",
      location: "Ahmedabad",
    },

    // ✅ TRUST FLAGS (future UI use)
    features: {
      loanAvailable: true,
      exchangeAvailable: true,
      warrantyAvailable: false,
    },
  },

  {
    id: 2,
    brand: "Maruti",
    model: "Swift VXI",
    year: 2018,
    price: 395000,
    km: 72000,
    fuel: "Petrol",
    transmission: "Manual",
    ownership: "1st Owner",
    regState: "GJ-03",
    color: "Red",
    insurance: "Valid",
    engine: "1.2L Petrol",
    mileage: "20 km/l",

    image: CAR_IMAGES.car1,
    images: [
      CAR_IMAGES.car1,
      CAR_IMAGES.car1,
    ],

    description:
      "Maruti Swift VXI, fuel efficient and reliable. Perfect family hatchback with low maintenance cost.",

    inspection: {
      accidentFree: true,
      serviceHistory: true,
      tyres: "70%",
      engineCondition: "Good",
      gearboxCondition: "Good",
    },

    dealer: {
      name: "Prime Auto Deals",
      phone: "9999999999",
      whatsapp: "919999999999",
      location: "Ahmedabad",
    },

    features: {
      loanAvailable: true,
      exchangeAvailable: true,
      warrantyAvailable: false,
    },
  },

  {
    id: 3,
    brand: "Hyundai",
    model: "i20 Sportz",
    year: 2019,
    price: 495000,
    km: 58000,
    fuel: "Petrol",
    transmission: "Manual",
    ownership: "1st Owner",
    regState: "GJ-01",
    color: "Silver",
    insurance: "Valid",
    engine: "1.2L Petrol",
    mileage: "18 km/l",

    image: CAR_IMAGES.car1,
    images: [
      CAR_IMAGES.car1,
      CAR_IMAGES.car1,
    ],

    description:
      "Hyundai i20 Sportz with premium interior and excellent driving comfort. Very well maintained.",

    inspection: {
      accidentFree: true,
      serviceHistory: true,
      tyres: "80%",
      engineCondition: "Excellent",
      gearboxCondition: "Smooth",
    },

    dealer: {
      name: "Prime Auto Deals",
      phone: "9999999999",
      whatsapp: "919999999999",
      location: "Ahmedabad",
    },

    features: {
      loanAvailable: true,
      exchangeAvailable: true,
      warrantyAvailable: true,
    },
  },

  {
    id: 4,
    brand: "Hyundai",
    model: "Creta SX",
    year: 2018,
    price: 875000,
    km: 69000,
    fuel: "Diesel",
    transmission: "Manual",
    ownership: "1st Owner",
    regState: "GJ-05",
    color: "Black",
    insurance: "Valid",
    engine: "1.6L Diesel",
    mileage: "19 km/l",

    image: CAR_IMAGES.car1,
    images: [
      CAR_IMAGES.car1,
      CAR_IMAGES.car1,
    ],

    description:
      "Hyundai Creta SX diesel, powerful SUV with excellent road presence and comfort.",

    inspection: {
      accidentFree: true,
      serviceHistory: true,
      tyres: "78%",
      engineCondition: "Excellent",
      gearboxCondition: "Excellent",
    },

    dealer: {
      name: "Prime Auto Deals",
      phone: "9999999999",
      whatsapp: "919999999999",
      location: "Ahmedabad",
    },

    features: {
      loanAvailable: true,
      exchangeAvailable: false,
      warrantyAvailable: true,
    },
  },
];
