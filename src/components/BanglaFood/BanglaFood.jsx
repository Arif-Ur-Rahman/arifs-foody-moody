import React from "react";
import FoodMenu from "../FoodMenu/FoodMenu";
import cuisines from "../../constants/cuisines";
import food1 from "../../assets/Food_Image/Food1.jpg";
import food2 from "../../assets/Food_Image/food2.jpg";
import food3 from "../../assets/Food_Image/food3.jpg";
import food4 from "../../assets/Food_Image/food4.jpeg";

const products = [
  {
    id: 1,
    image: food4,
    title: "Delicious Food 1",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 2,
    image: food3,
    title: "Delicious Food 2",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 3,
    image: food2,
    title: "Delicious Food 3",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 4,
    image: food1,
    title: "Delicious Food 4",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 5,
    image: food4,
    title: "Delicious Food 5",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 6,
    image: food4,
    title: "Delicious Food 6",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 7,
    image: food4,
    title: "Delicious Food 7",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 8,
    image: food4,
    title: "Delicious Food 8",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
  {
    id: 9,
    image: food4,
    title: "Delicious Food 9",
    oldPrice: 20,
    newPrice: 18,
    quantity:1,
    ingredients: "Rice, Chicken, Vegetables",
  },
];

function BanglaFood() {
  return <FoodMenu products={products} cuisine={cuisines.bangladeshi} />;
}

export default BanglaFood;
