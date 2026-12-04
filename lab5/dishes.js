const dishes = [
  {
    "keyword": "mushroom_soup",
    "name": "Грибной суп-пюре",
    "price": 185,
    "category": "soup",
    "count": "330 г",
    "image": "menu/soups/mushroom_soup.jpg",
    "kind": "veg"
  },
  {
    "keyword": "gazpacho",
    "name": "Гаспачо",
    "price": 195,
    "category": "soup",
    "count": "350 г",
    "image": "menu/soups/gazpacho.jpg",
    "kind": "veg"
  },
  {
    "keyword": "norwegian_soup",
    "name": "Норвежский суп",
    "price": 270,
    "category": "soup",
    "count": "330 г",
    "image": "menu/soups/norwegian_soup.jpg",
    "kind": "fish"
  },
  {
    "keyword": "chicken_cutlets",
    "name": "Котлеты из курицы с картофельным пюре",
    "price": 225,
    "category": "main_course",
    "count": "330 г",
    "image": "menu/main_course/chickencutletsandmashedpotatoes.jpg",
    "kind": "meat"
  },
  {
    "keyword": "fried_potatoes",
    "name": "Жареная картошка с грибами",
    "price": 150,
    "category": "main_course",
    "count": "250 г",
    "image": "menu/main_course/friedpotatoeswithmushrooms1.jpg",
    "kind": "veg"
  },
  {
    "keyword": "lasagna",
    "name": "Лазанья",
    "price": 385,
    "category": "main_course",
    "count": "310 г",
    "image": "menu/main_course/lasagna.jpg",
    "kind": "meat"
  },
  {
    "keyword": "carrot_juice",
    "name": "Морковный сок",
    "price": 120,
    "category": "drink",
    "count": "300 мл",
    "image": "menu/beverages/carrotjuice.jpg",
    "kind": "cold"
  },
  {
    "keyword": "apple_juice",
    "name": "Яблочный сок",
    "price": 120,
    "category": "drink",
    "count": "300 мл",
    "image": "menu/beverages/applejuice.jpg",
    "kind": "cold"
  },
  {
    "keyword": "orange_juice",
    "name": "Апельсиновый сок",
    "price": 150,
    "category": "drink",
    "count": "250 мл",
    "image": "menu/beverages/orangejuice.jpg",
    "kind": "cold"
  },
  {
    "keyword": "ukha",
    "name": "Уха",
    "price": 240,
    "category": "soup",
    "count": "350 г",
    "image": null,
    "kind": "fish",
    "icon": "🍲"
  },
  {
    "keyword": "borscht",
    "name": "Борщ с говядиной",
    "price": 230,
    "category": "soup",
    "count": "350 г",
    "image": null,
    "kind": "meat",
    "icon": "🥣"
  },
  {
    "keyword": "chicken_soup",
    "name": "Куриный суп с лапшой",
    "price": 210,
    "category": "soup",
    "count": "330 г",
    "image": null,
    "kind": "meat",
    "icon": "🍜"
  },
  {
    "keyword": "salmon",
    "name": "Лосось на гриле",
    "price": 430,
    "category": "main_course",
    "count": "270 г",
    "image": null,
    "kind": "fish",
    "icon": "🐟"
  },
  {
    "keyword": "cod",
    "name": "Треска с овощами",
    "price": 350,
    "category": "main_course",
    "count": "290 г",
    "image": null,
    "kind": "fish",
    "icon": "🐟"
  },
  {
    "keyword": "vegetable_risotto",
    "name": "Ризотто с овощами",
    "price": 260,
    "category": "main_course",
    "count": "290 г",
    "image": null,
    "kind": "veg",
    "icon": "🍚"
  },
  {
    "keyword": "tuna_salad",
    "name": "Салат с тунцом",
    "price": 280,
    "category": "salad",
    "count": "220 г",
    "image": null,
    "kind": "fish",
    "icon": "🥗"
  },
  {
    "keyword": "chicken_caesar",
    "name": "Цезарь с курицей",
    "price": 260,
    "category": "salad",
    "count": "230 г",
    "image": null,
    "kind": "meat",
    "icon": "🥗"
  },
  {
    "keyword": "greek_salad",
    "name": "Греческий салат",
    "price": 230,
    "category": "salad",
    "count": "220 г",
    "image": null,
    "kind": "veg",
    "icon": "🥗"
  },
  {
    "keyword": "caprese",
    "name": "Капрезе",
    "price": 240,
    "category": "salad",
    "count": "190 г",
    "image": null,
    "kind": "veg",
    "icon": "🍅"
  },
  {
    "keyword": "hummus",
    "name": "Хумус с питой",
    "price": 190,
    "category": "salad",
    "count": "180 г",
    "image": null,
    "kind": "veg",
    "icon": "🫓"
  },
  {
    "keyword": "vinaigrette",
    "name": "Винегрет",
    "price": 160,
    "category": "salad",
    "count": "200 г",
    "image": null,
    "kind": "veg",
    "icon": "🥗"
  },
  {
    "keyword": "black_tea",
    "name": "Чёрный чай",
    "price": 85,
    "category": "drink",
    "count": "250 мл",
    "image": null,
    "kind": "hot",
    "icon": "🍵"
  },
  {
    "keyword": "cappuccino",
    "name": "Капучино",
    "price": 155,
    "category": "drink",
    "count": "250 мл",
    "image": null,
    "kind": "hot",
    "icon": "☕"
  },
  {
    "keyword": "cocoa",
    "name": "Какао",
    "price": 140,
    "category": "drink",
    "count": "250 мл",
    "image": null,
    "kind": "hot",
    "icon": "☕"
  },
  {
    "keyword": "macaron",
    "name": "Макарон",
    "price": 95,
    "category": "dessert",
    "count": "30 г",
    "image": null,
    "kind": "small",
    "icon": "🍪"
  },
  {
    "keyword": "cookie",
    "name": "Шоколадное печенье",
    "price": 85,
    "category": "dessert",
    "count": "45 г",
    "image": null,
    "kind": "small",
    "icon": "🍪"
  },
  {
    "keyword": "truffle",
    "name": "Шоколадный трюфель",
    "price": 75,
    "category": "dessert",
    "count": "25 г",
    "image": null,
    "kind": "small",
    "icon": "🍫"
  },
  {
    "keyword": "cheesecake",
    "name": "Чизкейк",
    "price": 220,
    "category": "dessert",
    "count": "130 г",
    "image": null,
    "kind": "medium",
    "icon": "🍰"
  },
  {
    "keyword": "tiramisu",
    "name": "Тирамису",
    "price": 240,
    "category": "dessert",
    "count": "150 г",
    "image": null,
    "kind": "medium",
    "icon": "🍰"
  },
  {
    "keyword": "pancakes",
    "name": "Блинчики с ягодами",
    "price": 290,
    "category": "dessert",
    "count": "250 г",
    "image": null,
    "kind": "large",
    "icon": "🥞"
  }
];
