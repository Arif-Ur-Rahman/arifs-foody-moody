import React from "react";
import FoodMenu from "../FoodMenu/FoodMenu";
import cuisines from "../../constants/cuisines";
import hydarabadibiriyani from "../../assets/Food_Image/IndianFood/Hydarabadi.png";
import Naan from "../../assets/Food_Image/IndianFood/naan.png";
import Biriyani from "../../assets/Food_Image/IndianFood/ChickenBiriyani.png";
import Kazu from "../../assets/Food_Image/IndianFood/Kajukatli.png";
import halwa from "../../assets/Food_Image/IndianFood/gajarhalwa.png";
import fish from "../../assets/Food_Image/IndianFood/Fishcurry.png";
import dosa from "../../assets/Food_Image/IndianFood/dosa.png";
import Salad from "../../assets/Food_Image/IndianFood/Salad.png";

const products = [
  {
    id: 101,
    image: hydarabadibiriyani,
    title: "Hydarabadi Biriyani",
    oldPrice: 280,
    newPrice: 220,
    ingredients: "Rice, Spicy Chicken, Borhani",
    quantity: 1,
  },
  {
    id: 102,
    image: Naan,
    title: "Butter Naan",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Naan With Butter",
    quantity: 1,
  },
  {
    id: 103,
    image: halwa,
    title: "Gajar Halwa",
    oldPrice: 100,
    newPrice: 95,
    ingredients: "Gajar Halwa, Sweet and Testy",
    quantity: 1,
  },
  {
    id: 104,
    image: fish,
    title: "Fish Curry",
    oldPrice: 300,
    newPrice: 270,
    ingredients: "Rice with Fish Curry",
    quantity: 1,
  },
  {
    id: 105,
    image: Kazu,
    title: "Kazu Katli",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 106,
    image: Salad,
    title: "Fish Curry",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 107,
    image: halwa,
    title: "Delicious Food 7",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 108,
    image: Biriyani,
    title: "Delicious Food 8",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
  {
    id: 109,
    image: dosa,
    title: "Delicious Food 9",
    oldPrice: 20,
    newPrice: 18,
    ingredients: "Rice, Chicken, Vegetables",
    quantity: 1,
  },
];

function ChaineseFood() {
  return <FoodMenu products={products} cuisine={cuisines.chinese} />;
}

export default ChaineseFood;
