function FoodCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <h3>{product.product_name || "No Name"}</h3>

      <p>{product.brands || "Unknown Brand"}</p>

      <img
        src={product.image_small_url || "https://via.placeholder.com/150"}
        alt={product.product_name}
        style={{ width: "100%", height: "120px", objectFit: "cover" }}
      />

      <p>
        Calories:{" "}
        {product?.nutriments?.["energy-kcal_100g"] ?? "N/A"}
      </p>
      <p>
        Protein: {product?.nutriments?.proteins_100g ?? "N/A"}
      </p>
      <p>
        Carbs: {product?.nutriments?.carbohydrates_100g ?? "N/A"}
      </p>
      <p>
        Fat: {product?.nutriments?.fat_100g ?? "N/A"}
      </p>
    </div>
  );
}

export default FoodCard;