import FoodCard from "./FoodCard";

function FoodList({ products }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
      {products.map((product) => (
        <FoodCard key={product.code} product={product} />
      ))}
    </div>
  );
}

export default FoodList;