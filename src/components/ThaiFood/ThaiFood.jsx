import React from "react";
import FoodMenu from "../FoodMenu/FoodMenu";
import cuisines from "../../constants/cuisines";
import SweetCake from "../../assets/NetherlandsFood/Breakfast Cake.png";
import Chicken_Roll from "../../assets/NetherlandsFood/Chicken Roll.png";
import ChocolatePettis from "../../assets/NetherlandsFood/Chocolate Pettis.png";
import Kazu from "../../assets/Food_Image/IndianFood/Kajukatli.png";
import halwa from "../../assets/Food_Image/IndianFood/gajarhalwa.png";
import fish from "../../assets/Food_Image/IndianFood/Fishcurry.png";
import dosa from "../../assets/Food_Image/IndianFood/dosa.png";
import Salad from "../../assets/Food_Image/IndianFood/Salad.png";

const products = [
  {
    id: 601,
    image: SweetCake,
    title: "Sweet Cake",
    oldPrice: 280,
    newPrice: 220,
    ingredients: "Sweet Cake with Red Fruits",
    quantity: 1,
  },
  {
    id: 602,
    image: Chicken_Roll,
    title: "Chicken Roll",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Chicken Roll & Evening Snakes",
    quantity: 1,
  },
  {
    id: 603,
    image: ChocolatePettis,
    title: "Chocolate Pettis",
    oldPrice: 100,
    newPrice: 95,
    ingredients: "Chocolate Pettis with mouth watering chocolate flabour",
    quantity: 1,
  },
  {
    id: 604,
    image: fish,
    title: "Fish Curry",
    oldPrice: 300,
    newPrice: 270,
    ingredients: "Rice with Fish Curry",
    quantity: 1,
  },
  {
    id: 605,
    image: Kazu,
    title: "Kazu Katli",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 606,
    image: Salad,
    title: "Fish Curry",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 607,
    image: halwa,
    title: "Delicious Food 7",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 608,
    image: ChocolatePettis,
    title: "Delicious Food 8",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 609,
    image: dosa,
    title: "Delicious Food 9",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
];

function ThaiFood() {
  return <FoodMenu products={products} cuisine={cuisines.thai} />;
}

export default ThaiFood;
