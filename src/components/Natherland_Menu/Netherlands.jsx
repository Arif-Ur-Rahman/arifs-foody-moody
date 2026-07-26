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
    id: 301,
    image: SweetCake,
    title: "Sweet Cake",
    oldPrice: 280,
    newPrice: 220,
    ingredients: "Sweet Cake with Red Fruits",
    quantity: 1,
  },
  {
    id: 302,
    image: Chicken_Roll,
    title: "Chicken Roll",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Chicken Roll & Evening Snakes",
    quantity: 1,
  },
  {
    id: 303,
    image: ChocolatePettis,
    title: "Chocolate Pettis",
    oldPrice: 100,
    newPrice: 95,
    ingredients: "Chocolate Pettis with mouth watering chocolate flabour",
    quantity: 1,
  },
  {
    id: 304,
    image: fish,
    title: "Fish Curry",
    oldPrice: 300,
    newPrice: 270,
    ingredients: "Rice with Fish Curry",
    quantity: 1,
  },
  {
    id: 305,
    image: Kazu,
    title: "Kazu Katli",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 306,
    image: Salad,
    title: "Fish Curry",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 307,
    image: halwa,
    title: "Delicious Food 7",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 8,
    image: ChocolatePettis,
    title: "Delicious Food 8",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 9,
    image: dosa,
    title: "Delicious Food 9",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
];

function NetherlandsFood() {
  return <FoodMenu products={products} cuisine={cuisines.dutch} />;
}

export default NetherlandsFood;
