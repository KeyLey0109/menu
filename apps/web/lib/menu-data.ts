export interface MenuItem {
  id: string;
  name: string;
  price: string;
  image: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

const getImg = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=400`;

export const MENU_DATA: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters / Appetizers",
    icon: "Utensils",
    items: [
      { id: "s1", name: "Pumpkin Soup", price: "$12.00", image: getImg("1547592166-23ac45744acd") },
      { id: "s2", name: "Mushroom Soup", price: "$12.00", image: getImg("1547928576-96ec5043685c") },
      { id: "s3", name: "Mixed Salad", price: "$10.00", image: getImg("1512621776951-a57141f2eefd") },
      { id: "s4", name: "Caesar Salad", price: "$12.00", image: getImg("1550304943-4f24f54ddde9") },
      { id: "s5", name: "Garlic Bread", price: "$6.00", image: getImg("1573140247632-f8fd74997d5c") },
      { id: "s6", name: "Cheese Board", price: "$18.00", image: getImg("1631515243349-e0cb75fb8d3a") },
      { id: "s7", name: "Fried Calamari", price: "$14.00", image: getImg("1599487488170-d11ec9c172f0") },
      { id: "s8", name: "Onion Rings", price: "$7.00", image: getImg("1639146504205-5946c1a194c6") },
      { id: "s9", name: "Tomato Bruschetta", price: "$9.00", image: getImg("1572656631137-7935297eff55") },
      { id: "s10", name: "Chicken Tenders", price: "$11.00", image: getImg("1562967914-608f82629710") },
    ]
  },
  {
    id: "main",
    name: "Main Courses",
    icon: "Pizza",
    items: [
      { id: "m1", name: "Beefsteak Black Pepper", price: "$28.00", image: getImg("1600891964092-4316c288032e") },
      { id: "m2", name: "Beef Wellington", price: "$35.00", image: getImg("1544025162-d76694265947") },
      { id: "m3", name: "Roast Beef", price: "$24.00", image: getImg("1558030006-450675393462") },
      { id: "m4", name: "Beef Stew", price: "$22.00", image: getImg("1534939561126-855b8675edd7") },
      { id: "m5", name: "BBQ Pork Ribs", price: "$26.00", image: getImg("1529692236671-f1f6e9481b2b") },
      { id: "m6", name: "Pork Chops", price: "$20.00", image: getImg("1432139509613-5c4255815697") },
      { id: "m7", name: "Lamb Chops", price: "$30.00", image: getImg("1603360946369-dc9bb6258143") },
      { id: "m8", name: "Pan-seared Salmon", price: "$25.00", image: getImg("1467003909585-2f8a72700288") },
      { id: "m9", name: "Fish and Chips", price: "$18.00", image: getImg("1524335619130-9eb58435520e") },
      { id: "m10", name: "Lobster Thermidor", price: "$45.00", image: getImg("1559742811-822833005dec") },
      { id: "m11", name: "Grilled Chicken", price: "$18.00", image: getImg("1532550907401-a500c9a5743a") },
      { id: "m12", name: "Duck Breast Orange", price: "$26.00", image: getImg("1514516348922-0a15320516ca") },
      { id: "m13", name: "Chicken Parmesan", price: "$20.00", image: getImg("1632778149975-40046751888e") },
      { id: "m14", name: "Spaghetti Bolognese", price: "$16.00", image: getImg("1622973536968-3ead9e780960") },
      { id: "m15", name: "Fettuccine Alfredo", price: "$17.00", image: getImg("1645112481338-3560e9499872") },
      { id: "m16", name: "Seafood Pasta", price: "$22.00", image: getImg("1563379926898-05f4575a45d8") },
      { id: "m17", name: "Mushroom Risotto", price: "$19.00", image: getImg("1476124369491-e7addf5db371") },
      { id: "m18", name: "Baked Ziti", price: "$18.00", image: getImg("1551183053-bf91a1d81141") },
      { id: "m19", name: "Margherita Pizza", price: "$15.00", image: getImg("1574071318508-1cdbad80ad38") },
      { id: "m20", name: "Pepperoni Pizza", price: "$17.00", image: getImg("1628840042765-356cda07504e") },
    ]
  },
  {
    id: "sides",
    name: "Side Dishes",
    icon: "Carrot",
    items: [
      { id: "sd1", name: "Mashed Potatoes", price: "$6.00", image: getImg("1514432324607-a09d9b4aefdd") },
      { id: "sd2", name: "French Fries", price: "$5.00", image: getImg("1630384066252-19bc11556210") },
      { id: "sd3", name: "Sweet Potato Fries", price: "$6.00", image: getImg("1541592106381-b31e9a779575") },
      { id: "sd4", name: "Baked Potato", price: "$6.00", image: getImg("1518977676601-b53f02ac6d31") },
      { id: "sd5", name: "Steamed Vegetables", price: "$7.00", image: getImg("1546069901-ba9599a7e63c") },
      { id: "sd6", name: "Grilled Asparagus", price: "$8.00", image: getImg("1515471204579-28becb8aba02") },
      { id: "sd7", name: "Coleslaw", price: "$5.00", image: getImg("1554118811-1e0d58224f24") },
      { id: "sd8", name: "Mac & Cheese", price: "$9.00", image: getImg("1543339308-43e59d6b73a6") },
      { id: "sd9", name: "Sautéed Mushrooms", price: "$8.00", image: getImg("1599487488170-d11ec9c172f0") },
      { id: "sd10", name: "Creamed Spinach", price: "$8.00", image: getImg("1514432324607-a09d9b4aefdd") },
    ]
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: "Cake",
    items: [
      { id: "d1", name: "Panna Cotta", price: "$9.00", image: getImg("1488426862026-3ee34a7d66df") },
      { id: "d2", name: "Caramel Flan", price: "$8.00", image: getImg("1541783245831-57d6fb0926d3") },
      { id: "d3", name: "Tiramisu", price: "$10.00", image: getImg("1571877227200-a0d98ea607e9") },
      { id: "d4", name: "Cheesecake", price: "$11.00", image: getImg("1533134242443-d4fd215305ad") },
      { id: "d5", name: "Chocolate Brownie", price: "$9.00", image: getImg("1606313564200-e75d5e30476c") },
      { id: "d6", name: "Apple Pie", price: "$8.00", image: getImg("1568571780765-9276ac8b75a2") },
      { id: "d7", name: "Fruit Tart", price: "$9.00", image: getImg("1519915028121-70e996f2d01c") },
      { id: "d8", name: "Lemon Pound Cake", price: "$7.00", image: getImg("1519915028121-70e996f2d01c") },
      { id: "d9", name: "Creme Brulee", price: "$10.00", image: getImg("1481391243133-f96216dcb5d2") },
      { id: "d10", name: "Vanilla Ice Cream", price: "$6.00", image: getImg("1570197788417-0e82375c9371") },
    ]
  },
  {
    id: "beverages",
    name: "Beverages",
    icon: "Coffee",
    items: [
      { id: "b1", name: "Fresh Orange Juice", price: "$5.00", image: getImg("1613478223719-2ab802602423") },
      { id: "b2", name: "Apple Juice", price: "$5.00", image: getImg("1568383245703-b6fccedeefba") },
      { id: "b3", name: "Lemonade", price: "$4.00", image: getImg("1523677012304-58eb5ba298ff") },
      { id: "b4", name: "Iced Peach Tea", price: "$5.00", image: getImg("1556679343-c7306c1976bc") },
      { id: "b5", name: "Sparkling Water", price: "$3.00", image: getImg("1548939619-20c295786729") },
      { id: "b6", name: "Cola / Soda", price: "$3.00", image: getImg("1622483767028-3f66f34a50f4") },
      { id: "b7", name: "Classic Mojito", price: "$12.00", image: getImg("1513558161293-cdaf765ed2fd") },
      { id: "b8", name: "Iced Latte", price: "$6.00", image: getImg("1461023058943-07fcbe16d735") },
      { id: "b9", name: "Hot Espresso", price: "$4.00", image: getImg("1510591509098-f4fdc6d0ff04") },
      { id: "b10", name: "Hot Cappuccino", price: "$6.00", image: getImg("1534778101976-62847782c213") },
    ]
  },
  {
    id: "wines",
    name: "Premium Wines",
    icon: "GlassWater",
    items: [
      { id: "w1", name: "Cabernet Sauvignon", price: "$15.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w2", name: "Merlot", price: "$14.00", image: getImg("1553361371-9bb22f932cbe") },
      { id: "w3", name: "Pinot Noir", price: "$16.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w4", name: "Chardonnay", price: "$13.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w5", name: "Sauvignon Blanc", price: "$14.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w6", name: "Pinot Grigio", price: "$13.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w7", name: "Champagne", price: "$25.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w8", name: "Prosecco", price: "$12.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w9", name: "Rosé Wine", price: "$11.00", image: getImg("1510812431401-41d2bd2722f3") },
      { id: "w10", name: "Moscato", price: "$10.00", image: getImg("1510812431401-41d2bd2722f3") },
    ]
  }
];
