import { useNavigate } from "react-router-dom";

function FoodCard({ product }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.code}`);
  };

  return (
    <div
      onClick={handleClick}
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        cursor: "pointer",
        width: "200px",
      }}
    >
      <h3>{product.product_name}</h3>
      <p>{product.brands}</p>
    </div>
  );
}

export default FoodCard;