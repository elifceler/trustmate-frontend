import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState("");
  const [sellers, setSellers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://trustmate-backend-api.onrender.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setSelected(data.products[0]);
      });
  }, []);

  useEffect(() => {
    if (selected) {
      fetch(`https://trustmate-backend-api.onrender.com/sellers/${selected}`)
        .then((res) => res.json())
        .then((data) => setSellers(data.sellers || []));
    }
  }, [selected]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Ürün Seç</h1>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="p-2 border rounded"
      >
        {products.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {sellers.map((seller) => (
          <div
            key={seller.seller}
            className="border rounded-lg p-4 shadow hover:shadow-lg cursor-pointer transition"
            onClick={() =>
              navigate(`/product/${selected}/${seller.seller}`)
            }
          >
            <h2 className="font-semibold text-lg">{selected}</h2>
            <p className="text-gray-600">{seller.seller}</p>
            <p className="text-green-700 font-bold">{seller.price}₺</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
