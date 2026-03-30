import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const isSaved = saved.some((p) => p.code === barcode);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );

        if (!cancelled) {
          setProduct(res.data.product);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [barcode]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>No data found</p>;

  return (
    <div>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>{product.product_name}</h2>

      <p>Brand: {product.brands}</p>

      <p>Calories: {product?.nutriments?.["energy-kcal_100g"]}</p>
      <p>Protein: {product?.nutriments?.proteins_100g}</p>
      <p>Carbs: {product?.nutriments?.carbohydrates_100g}</p>
      <p>Fat: {product?.nutriments?.fat_100g}</p>

      <button
        onClick={() =>
          isSaved
            ? dispatch({ type: "REMOVE", code: barcode })
            : dispatch({ type: "ADD", product })
        }
      >
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  );
}

export default DetailPage;