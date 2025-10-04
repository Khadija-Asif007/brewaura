"use client";
import React from "react";
import Image from "next/image";

const MenuPage: React.FC = () => {
  const menuItems = [
    {
      name: "Cappuccino",
      price: "$4.50",
      img: "/c.jpg",
    },
    {
      name: "Espresso",
      price: "$3.00",
      img: "/e.jpg",
    },
    {
      name: "Latte",
      price: "$4.00",
      img: "/l.jpg",
    },
  ];

  return (
    <section className="container mx-auto px-6 py-12 text-center">
      <h1 className="text-4xl font-bold mb-8 text-coffee-dark">Our Menu</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-4 hover:scale-105 transition-transform"
          >
            <Image
              src={item.img}
              alt={item.name}
              width={400}
              height={300}
              className="rounded-xl mb-4 object-cover"
            />
            <h2 className="text-2xl font-semibold text-coffee-dark">
              {item.name}
            </h2>
            <p className="text-lg text-coffee text-gray-600">{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuPage;
