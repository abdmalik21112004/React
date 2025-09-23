import React from "react";

const Vegetables = () => {
  const products = [
    { title: "Cabbage", id: 1, color: "green" },
    { title: "Garlic", id: 2, color: "white" },
    { title: "Apple", id: 3, color: "red" },
  ];

  return (
    <>
      <div>Vegetables</div>
      <div>
        {products.map((product, index) => {
          const { title, id, color } = product;
          return (
            <div key={index}>
              {title} {id} {color}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Vegetables;
