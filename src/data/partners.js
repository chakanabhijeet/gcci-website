
const files = [
  "client_1.jpg","client_2.png","client_3.png","client_4.png","client_5.jpg","client_6.png",
  "client_7.png","client_8.jpg","client_9.png","client_10.png","client_11.png","client_12.png",
  "client_13.png","client_14.avif","client_15.png","client_16.png","client_17.png","client_18.png",
  "client_19.png","client_20.webp","client_21.png","client_22.png","client_23.jpg","client_24.webp",
  "client_25.png","client_26.png","client_27.png","client_28.png","client_29.jpg","client_30.png",
  "client_31.png","client_32.png","client_33.png","client_34.png","client_35.jpg","client_36.jpg",
  "client_37.png","client39.jpeg","client_40.png","client40.jpeg","client_41.png","client_42.jpeg",
];

export const partners = files.map((file, i) => ({
  id: i + 1,
  name: `Client ${i + 1}`,
  logo: `/images/clients/${file}`,
}));