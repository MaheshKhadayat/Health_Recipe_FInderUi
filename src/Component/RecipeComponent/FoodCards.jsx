import React from "react";
import FoodCard from "./FoodCard";
import Meditera from "../../assets/Food.png";
import Avocodo from "../../assets/2.jpg";
import Lemon from "../../assets/3.jpg";
import Veggie from "../../assets/4.jpg";
import SweetPotato from "../../assets/5.jpg";
import GreekYogurt from "../../assets/6.jpg";
import LentilSoup from "../../assets/7.jpg";
import BananaOat from "../../assets/8.jpg";

const FoodCards = () => {
  return (
    <div className="grid grid-cols-3 gap-x-16 gap-y-8 mt-2">
      <FoodCard
        img={Meditera}
        title="Mediterranean Chickpea Salad"
        Desc="A vibrant, protein-packed salad tossed in a lemon-olive oil dressing."
        NPeople={2}
        preptime={10}
        time={0}
      />

      <FoodCard
        img={Avocodo}
        title="Avocado & Tomato Wholegrain Toast"
        Desc="Creamy avocado spread on toasted wholegrain bread, topped with juicy tomatoes."
        NPeople={1}
        preptime={5}
        time={5}
      />

      <FoodCard
        img={Lemon}
        title="One-Pan Lemon Garlic Salmon with..."
        Desc="An easy weeknight dinner of flaky salmon and tender asparagus."
        NPeople={2}
        preptime={5}
        time={12}
      />

      <FoodCard
        img={Veggie}
        title="Quinoa Veggie Power Bowl"
        Desc="A balanced bowl of fluffy quinoa, roasted veggies and protein-rich..."
        NPeople={2}
        preptime={10}
        time={15}
      />

      <FoodCard
        img={SweetPotato}
        title="Sweet Potato Black Bean Tacos"
        Desc="Smoky roasted sweet potatoes and black beans tucked into warm tortillas."
        NPeople={3}
        preptime={10}
        time={15}
      />

      <FoodCard
        img={GreekYogurt}
        title="Greek Yogurt Berry Parfait"
        Desc="Layers of creamy yogurt, fresh berries and crunchy oats for a high-protein snack."
        NPeople={1}
        preptime={5}
        time={0}
      />

      <FoodCard
        img={LentilSoup}
        title="Lentil & Spinach Soup"
        Desc="A hearty 30-minute soup rich in plant protein and iron."
        NPeople={4}
        preptime={10}
        time={20}
      />

      <FoodCard
        img={BananaOat}
        title="Banana Oat Pancakes"
        Desc="Flour-free pancakes sweetened naturally with ripe bananas."
        NPeople={2}
        preptime={5}
        time={10}
      />
    </div>
  );
};

export default FoodCards;
