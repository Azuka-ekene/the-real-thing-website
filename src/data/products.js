import box1 from "../assets/minibox.jpeg";
import box2 from "../assets/classicBox.jpeg";
import box3 from "../assets/premiumBox.jpeg";

import ArgentinaRetro from "../assets/ArgentinaRetro.jpeg";
import BarcelonaHome from "../assets/BarcelonaHome.jpeg";
import ChelseaAway from "../assets/ChelseaAway.jpeg";
import LiverpoolHome from "../assets/LiverpoolHome.jpeg";
import NigeriaAway from "../assets/NigeriaAway.jpeg";
import NigeriaRare from "../assets/NigeriaRare.jpeg";
import ACMilan from "../assets/ACMilan Away.jpg";
import CelticsAway from "../assets/CelticsAway.jpg";
import ChelseaHome from "../assets/ChelseaHome.jpg";
import EnglandHome from "../assets/EnglandHome.jpg";
import GiftBundle88 from "../assets/GiftBundle88.jpeg";
import GiftBundle72 from "../assets/GiftBundle72.jpeg";
import GiftBundle69 from "../assets/GiftBundle69.jpeg";
import GiftBundle70 from "../assets/GiftBundle70.jpeg";
import GiftBundle106 from "../assets/GiftBundle106.jpeg";
import GiftBundle62 from "../assets/GiftBundle62.jpeg";
import GiftBundle99 from "../assets/GiftBundle99.jpeg";
import GiftBundle85 from "../assets/GiftBundle85.jpeg";
import GiftBundle92 from "../assets/GiftBundle92.jpeg";
import GiftBundle90 from "../assets/GiftBundle90.jpeg";
import GiftBundle35 from "../assets/GiftBundle35.jpeg";
import GiftBundle069 from "../assets/GiftBundle069.jpeg";
import GiftBundle55 from "../assets/GiftBundle55.jpeg";
import GiftBundle115 from "../assets/GiftBundle115.jpeg";
import GiftBundle102 from "../assets/GiftBundle102.jpeg";
import GiftBundle76 from "../assets/GiftBundle76.jpeg";
import GiftBundle1020 from "../assets/GiftBundle1020.jpeg";
import GiftBundle550 from "../assets/GiftBundle550.jpeg";
import GiftBundle52 from "../assets/GiftBundle52.jpeg";
import GiftBundle520 from "../assets/GiftBundle520.jpeg";
import GiftBundle46 from "../assets/GiftBundle46.jpeg";
import GiftBundle620 from "../assets/GiftBundle620.jpeg";
import GiftBundle695 from "../assets/GiftBundle695.jpeg";
import GiftBundle29 from "../assets/GiftBundle29.jpeg";
import GiftBundle880 from "../assets/GiftBundle880.jpeg";
import GiftBundle500 from "../assets/GiftBundle500.jpeg";
import GiftBundle590 from "../assets/GiftBundle590.jpeg";
import GiftBundle790 from "../assets/GiftBundle790.jpeg";
import GiftBundle6900 from "../assets/GiftBundle6900.jpeg";
import GiftBundle7900 from "../assets/GiftBundle7900.jpeg";
import GiftBundle955 from "../assets/GiftBundle955.jpeg";
import GiftBundle92000 from "../assets/GiftBundle92000.jpeg";
import GiftBundle96 from "../assets/GiftBundle96.jpeg";
import GiftBundle89 from "../assets/GiftBundle89.jpeg";

export const ALL_PRODUCTS = [
  // ── BOXES ──
  { id: "box-1", name: "Mini Box", price: 7000, img: box1, category: "box", route: "/boxes" },
  { id: "box-2", name: "Classic Box", price: 7000, img: box2, category: "box", route: "/boxes" },
  { id: "box-3", name: "Premium Box", price: 10000, img: box3, category: "box", route: "/boxes" },

  // ── JERSEYS ──
  { id: "j-1", name: "Argentina Retro Jersey", price: 45000, img: ArgentinaRetro, category: "jersey", route: "/gifts" },
  { id: "j-2", name: "Barcelona Home Jersey", price: 45000, img: BarcelonaHome, category: "jersey", route: "/gifts" },
  { id: "j-3", name: "Chelsea Away Jersey", price: 45000, img: ChelseaAway, category: "jersey", route: "/gifts" },
  { id: "j-4", name: "Liverpool Home Jersey", price: 45000, img: LiverpoolHome, category: "jersey", route: "/gifts" },
  { id: "j-5", name: "Nigeria Away Jersey", price: 45000, img: NigeriaAway, category: "jersey", route: "/gifts" },
  { id: "j-6", name: "Nigeria Rare Jersey", price: 45000, img: NigeriaRare, category: "jersey", route: "/gifts" },
  { id: "j-7", name: "AC Milan Away Jersey", price: 45000, img: ACMilan, category: "jersey", route: "/gifts" },
  { id: "j-8", name: "Celtics Away Jersey", price: 45000, img: CelticsAway, category: "jersey", route: "/gifts" },
  { id: "j-9", name: "Chelsea Home Jersey", price: 45000, img: ChelseaHome, category: "jersey", route: "/gifts" },
  { id: "j-10", name: "England Home Jersey", price: 45000, img: EnglandHome, category: "jersey", route: "/gifts" },

  // ── BUNDLES ──
  { id: "b-11", name: "Gift Bundle (Jersey + Customized Mug + Wine + Slides)", price: 88000, img: GiftBundle88, category: "bundle", route: "/gifts" },
  { id: "b-12", name: "Gift Bundle (Jersey + Chocolates + Stanley Cup + Self Care Set)", price: 72000, img: GiftBundle72, category: "bundle", route: "/gifts" },
  { id: "b-13", name: "Gift Bundle (Slides + Socks + Leather Bag)", price: 69000, img: GiftBundle69, category: "bundle", route: "/gifts" },
  { id: "b-14", name: "Gift Bundle (Jersey + Slides)", price: 70000, img: GiftBundle70, category: "bundle", route: "/gifts" },
  { id: "b-15", name: "Gift Bundle (Jersey + Leather Bag + Leather Belt + Clipper + Headset)", price: 106000, img: GiftBundle106, category: "bundle", route: "/gifts" },
  { id: "b-16", name: "Gift Bundle (Jersey + Customized Mug + Customized Waterbottle)", price: 62000, img: GiftBundle62, category: "bundle", route: "/gifts" },
  { id: "b-17", name: "Gift Bundle (Customized Hoodie + Poedagar Timepiece + Customized Mug + Lattafa Perfume)", price: 99000, img: GiftBundle99, category: "bundle", route: "/gifts" },
  { id: "b-18", name: "Gift Bundle (Jersey + Boxers x3 + Socks x5 + Lattafa Perfume)", price: 85000, img: GiftBundle85, category: "bundle", route: "/gifts" },
  { id: "b-19", name: "Gift Bundle (Jersey + Boxers x3 + Socks x5 + Cufflinks + Leather Belt + Poedagar Timepiece)", price: 92000, img: GiftBundle92, category: "bundle", route: "/gifts" },
  { id: "b-20", name: "Gift Bundle (Leather Bag + Headphones + Digital Clock + Laptop Stand + Mouse + Journal)", price: 90000, img: GiftBundle90, category: "bundle", route: "/gifts" },
  { id: "b-21", name: "Gift Bundle (All in One Set)", price: 35500, img: GiftBundle35, category: "bundle", route: "/gifts" },
  { id: "b-22", name: "Gift Bundle (Bouquet of Caps)", price: 69000, img: GiftBundle069, category: "bundle", route: "/gifts" },
  { id: "b-23", name: "Gift Bundle (Leather Bag + Laptop Stand)", price: 55000, img: GiftBundle55, category: "bundle", route: "/gifts" },
  { id: "b-24", name: "Gift Bundle (Leather Bag + Laptop Stand + All In One + Headphones + Mouse + Leather Slides)", price: 115000, img: GiftBundle115, category: "bundle", route: "/gifts" },
  { id: "b-25", name: "Gift Bundle (Jersey + Speaker + Clipper + Lattafa Mini Perfumes x4 + Mug)", price: 102000, img: GiftBundle102, category: "bundle", route: "/gifts" },
  { id: "b-26", name: "Gift Bundle (Jersey + Leather Bag)", price: 76000, img: GiftBundle76, category: "bundle", route: "/gifts" },
  { id: "b-27", name: "Gift Bundle (Jersey + Leather Bag + Sunglasses + Chocolates + Leather Slides)", price: 102000, img: GiftBundle1020, category: "bundle", route: "/gifts" },
  { id: "b-28", name: "Gift Bundle (All in One + Poedagar Timepiece)", price: 55000, img: GiftBundle550, category: "bundle", route: "/gifts" },
  { id: "b-29", name: "Gift Bundle (Jersey + Leather Belt)", price: 52000, img: GiftBundle52, category: "bundle", route: "/gifts" },
  { id: "b-30", name: "Gift Bundle (Jersey + Box of Cookies)", price: 52000, img: GiftBundle520, category: "bundle", route: "/gifts" },
  { id: "b-31", name: "Gift Bundle (Jersey + Cufflinks)", price: 46000, img: GiftBundle46, category: "bundle", route: "/gifts" },
  { id: "b-32", name: "Gift Bundle (Jersey + Headphones + Clipper Set)", price: 62000, img: GiftBundle620, category: "bundle", route: "/gifts" },
  { id: "b-33", name: "Gift Bundle (Poedagar Timepiece + Lattafa Perfume + Tie Set)", price: 69500, img: GiftBundle695, category: "bundle", route: "/gifts" },
  { id: "b-34", name: "Gift Bundle (Clipper Set + Leather Belt)", price: 29500, img: GiftBundle29, category: "bundle", route: "/gifts" },
  { id: "b-35", name: "Gift Bundle (Tie Set + Cufflinks + Poedagar Timepiece + Lattafa Perfume + Leather Belt)", price: 88000, img: GiftBundle880, category: "bundle", route: "/gifts" },
  { id: "b-36", name: "Gift Bundle (Socks x5 + Leather Slides)", price: 50000, img: GiftBundle500, category: "bundle", route: "/gifts" },
  { id: "b-37", name: "Gift Bundle (Clipper + Leather Belt + Leather Wallet + Lattafa Perfume)", price: 59000, img: GiftBundle590, category: "bundle", route: "/gifts" },
  { id: "b-38", name: "Gift Bundle (Leather Bag + Laptop Stand + Headphones + Mouse)", price: 79000, img: GiftBundle790, category: "bundle", route: "/gifts" },
  { id: "b-39", name: "Gift Bundle (Jersey + Self Care Kit + Journal)", price: 69000, img: GiftBundle6900, category: "bundle", route: "/gifts" },
  { id: "b-40", name: "Gift Bundle (Jersey + Poedagar Timepiece + Power Bank)", price: 79000, img: GiftBundle7900, category: "bundle", route: "/gifts" },
  { id: "b-41", name: "Gift Bundle (Jersey + Customized Mug + Luxury Boots)", price: 95500, img: GiftBundle955, category: "bundle", route: "/gifts" },
  { id: "b-42", name: "Gift Bundle (Jersey + Boxers x3 + Socks x5 + Clipper + Luxury Singlets)", price: 92000, img: GiftBundle92000, category: "bundle", route: "/gifts" },
  { id: "b-43", name: "Gift Bundle (Jersey + Red Wine + Car Diffuser + Luxury Towels + Cufflinks + Socks x5)", price: 96000, img: GiftBundle96, category: "bundle", route: "/gifts" },
  { id: "b-44", name: "Gift Bundle (Jersey + Laptop Stand + Headphones + Customized Bottle + Luxury Singlets + Boxers x3 + Socks x5)", price: 89000, img: GiftBundle89, category: "bundle", route: "/gifts" },
];