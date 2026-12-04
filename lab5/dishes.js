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
    "keyword": "tomyum",
    "name": "Том ям",
    "price": 240,
    "category": "soup",
    "count": "350 г",
    "image": "menu/soups/tomyum.jpg",
    "kind": "fish"
  },
  {
    "keyword": "ramen",
    "name": "Рамен с мясом",
    "price": 230,
    "category": "soup",
    "count": "350 г",
    "image": "menu/soups/ramen.jpg",
    "kind": "meat"
  },
  {
    "keyword": "chicken",
    "name": "Куриный суп",
    "price": 210,
    "category": "soup",
    "count": "330 г",
    "image": "menu/soups/chicken.jpg",
    "kind": "meat"
  },
  {
    "keyword": "fishrice",
    "name": "Рыба с рисом",
    "price": 430,
    "category": "main_course",
    "count": "270 г",
    "image": "menu/main_course/fishrice.jpg",
    "kind": "fish"
  },
  {
    "keyword": "shrimppasta",
    "name": "Паста с креветками",
    "price": 350,
    "category": "main_course",
    "count": "290 г",
    "image": "menu/main_course/shrimppasta.jpg",
    "kind": "fish"
  },
  {
    "keyword": "pizza",
    "name": "Овощная пицца",
    "price": 260,
    "category": "main_course",
    "count": "290 г",
    "image": "menu/main_course/pizza.jpg",
    "kind": "veg"
  },
  {
    "keyword": "tunasalad",
    "name": "Салат с тунцом",
    "price": 280,
    "category": "salad",
    "count": "220 г",
    "image": "menu/salads_starters/tunasalad.jpg",
    "kind": "fish"
  },
  {
    "keyword": "caesar",
    "name": "Цезарь с курицей",
    "price": 260,
    "category": "salad",
    "count": "230 г",
    "image": "menu/salads_starters/caesar.jpg",
    "kind": "meat"
  },
  {
    "keyword": "saladwithegg",
    "name": "Салат с яйцом",
    "price": 230,
    "category": "salad",
    "count": "220 г",
    "image": "menu/salads_starters/saladwithegg.jpg",
    "kind": "veg"
  },
  {
    "keyword": "caprese",
    "name": "Капрезе",
    "price": 240,
    "category": "salad",
    "count": "190 г",
    "image": "menu/salads_starters/caprese.jpg",
    "kind": "veg"
  },
  {
    "keyword": "frenchfries1",
    "name": "Картофель фри",
    "price": 190,
    "category": "salad",
    "count": "180 г",
    "image": "menu/salads_starters/frenchfries1.jpg",
    "kind": "veg"
  },
  {
    "keyword": "frenchfries2",
    "name": "Картофель фри, большая порция",
    "price": 160,
    "category": "salad",
    "count": "200 г",
    "image": "menu/salads_starters/frenchfries2.jpg",
    "kind": "veg"
  },
  {
    "keyword": "tea",
    "name": "Чёрный чай",
    "price": 85,
    "category": "drink",
    "count": "250 мл",
    "image": "menu/beverages/tea.jpg",
    "kind": "hot"
  },
  {
    "keyword": "cappuccino",
    "name": "Капучино",
    "price": 155,
    "category": "drink",
    "count": "250 мл",
    "image": "menu/beverages/cappuccino.jpg",
    "kind": "hot"
  },
  {
    "keyword": "greentea",
    "name": "Зелёный чай",
    "price": 140,
    "category": "drink",
    "count": "250 мл",
    "image": "menu/beverages/greentea.jpg",
    "kind": "hot"
  },
  {
    "keyword": "donuts",
    "name": "Пончик",
    "price": 95,
    "category": "dessert",
    "count": "30 г",
    "image": "menu/desserts/donuts.jpg",
    "kind": "small"
  },
  {
    "keyword": "baklava",
    "name": "Пахлава",
    "price": 85,
    "category": "dessert",
    "count": "45 г",
    "image": "menu/desserts/baklava.jpg",
    "kind": "small"
  },
  {
    "keyword": "donuts2",
    "name": "Пончик с глазурью",
    "price": 75,
    "category": "dessert",
    "count": "25 г",
    "image": "menu/desserts/donuts2.jpg",
    "kind": "small"
  },
  {
    "keyword": "checheesecake",
    "name": "Чизкейк",
    "price": 220,
    "category": "dessert",
    "count": "130 г",
    "image": "menu/desserts/checheesecake.jpg",
    "kind": "medium"
  },
  {
    "keyword": "chocolatecheesecake",
    "name": "Шоколадный чизкейк",
    "price": 240,
    "category": "dessert",
    "count": "150 г",
    "image": "menu/desserts/chocolatecheesecake.jpg",
    "kind": "medium"
  },
  {
    "keyword": "chocolatecake",
    "name": "Шоколадный торт",
    "price": 290,
    "category": "dessert",
    "count": "250 г",
    "image": "menu/desserts/chocolatecake.jpg",
    "kind": "large"
  }
];
