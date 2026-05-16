import admin from 'firebase-admin';
import fs from 'fs';

// Read service account from file
const serviceAccountPath = './secret/dolphinhub-in-firebase-adminsdk-fbsvc-27fc8489b3.json';
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const bikesData = [
  {
    id: "hero-super-splendor",
    name: "Hero Super Splendor",
    type: "Commuter",
    pricePerDay: 299,
    pricePerHour: 49,
    description: "A reliable and fuel-efficient commuter bike perfect for daily city rides.",
    imageUrl: [
      "https://www.heromotocorp.com/content/dam/hero-commerce/in/en/products/executive/content-fragments/super-splendor-xtec/assets/Price.png",
      "https://www.heromotocorp.com/content/dam/hero-commerce/in/en/products/executive/content-fragments/super-splendor-xtec/assets/Compare-super-splendor-xtec.png"
    ],
    sketchfabEmbedId: '<div class="sketchfab-embed-wrapper"> <iframe title="Hero Super Splendor" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/d77c9013ed194606ab5545ab8dc1105c/embed?autospin=1&autostart=1&camera=0&preload=1&transparent=1&ui_infos=0&ui_watermark=0&ui_stop=0"> </iframe></div>',
    available: true,
    specs: { engine: "124.7 cc", mileage: "60 kmpl", color: "Black" }
  },
  {
    id: "honda-activa-5g",
    name: "Honda Activa 5G",
    type: "Scooter",
    pricePerDay: 249,
    pricePerHour: 39,
    description: "The most popular and easy-to-ride scooter, great for navigating traffic.",
    imageUrl: [
      "https://cdn.bikedekho.com/processedimages/honda/honda-activa/source/m_activa_41539345128.jpg?tr=w-420",
      "https://edge.sitecorecloud.io/hondamotorc388f-hmsi8ece-prodb777-e813/media/Project/HONDA2WI/honda2wheelersindia/new_asset_compressed/Scooter/activa110/ProductEMICalculator/EMI-Calculator.png"
    ],
    sketchfabEmbedId: '<div class="sketchfab-embed-wrapper"> <iframe title="Honda Activa" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/7d9b81d5b40a4ea79dd3a9e4b2c0216a/embed?autospin=1&autostart=1&camera=0&preload=1&transparent=1&ui_infos=0&ui_watermark=0&ui_stop=0"> </iframe></div>',
    available: true,
    specs: { engine: "109.19 cc", mileage: "60 kmpl", color: "Grey" }
  },
  {
    id: "royal-enfield-bullet-350",
    name: "Royal Enfield Bullet 350",
    type: "Cruiser",
    pricePerDay: 699,
    pricePerHour: 99,
    description: "Iconic cruiser with a powerful engine and unmatched road presence.",
    imageUrl: [
      "https://cdn.bikedekho.com/processedimages/royal-enfield/roadstar/source/roadstar68c28d299fba9.jpg",
      "https://images.91wheels.com/assets/b_images/gallery/royalenfield/bullet-350/royalenfield-bullet-350-0-1769515350.png"
    ],
    sketchfabEmbedId: '<div class="sketchfab-embed-wrapper"> <iframe title="Royal Enfield Classic 350" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/140720b0e07c499bac07831e606b4719/embed?autospin=1&autostart=1&camera=0&preload=1&transparent=1&ui_infos=0&ui_watermark=0&ui_stop=0"> </iframe></div>',
    available: true,
    specs: { engine: "346 cc", mileage: "37 kmpl", color: "Black" }
  },
  {
    id: "royal-enfield-himalayan",
    name: "Royal Enfield Himalayan",
    type: "Adventure",
    pricePerDay: 899,
    pricePerHour: 129,
    description: "Built for all roads, built for no roads. The perfect adventure touring companion.",
    imageUrl: [
      "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/himalayan-450/book-a-test-ride.png",
      "https://kriega.in/cdn/shop/files/kriega-os-base_himalayan-main1.jpg"
    ],
    sketchfabEmbedId: '<div class="sketchfab-embed-wrapper"> <iframe title="Himalayan Bike" frameborder="0" allowfullscreen mozallowfullscreen="true" webkitallowfullscreen="true" allow="autoplay; fullscreen; xr-spatial-tracking" xr-spatial-tracking execution-while-out-of-viewport execution-while-not-rendered web-share src="https://sketchfab.com/models/05d445414bca44c2b12ebb4e6b29ebd2/embed?autospin=1&autostart=1&camera=0&preload=1&transparent=1&ui_infos=0&ui_watermark=0&ui_stop=0"> </iframe></div>',
    available: true,
    specs: { engine: "411 cc", mileage: "30 kmpl", color: "Granite Black" }
  }
];

const seedDatabase = async () => {
  try {
    for (const bike of bikesData) {
      await db.collection("bikes").doc(bike.id).set(bike);
      console.log(`Successfully added bike: ${bike.name}`);
    }
    console.log("Database seeding completed!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database: ", error);
    process.exit(1);
  }
};

seedDatabase();
