import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink } from "react-router-dom";

// 設定API
const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          `${BASE_URL}/api/${API_PATH}/products`,
        );
        setProducts(response.data.products);
      } catch (error) {
        console.log(error.response);
      }
    };
    getProducts();
  }, []);

  return (
    <>
      <h1 className="text-center fw-bold">ALL ITEM</h1>
      <div className="container">
        <div className="row">
          {products.map((product) => (
            <div className="col-3 my-5 " key={product.id}>
              <div className="card ">
                <img
                  src={product.imageUrl}
                  className="card-img-top "
                  alt={product.title}
                />
                <div className="card-body">
                  <h5 className="card-title text-primary fw-bold">
                    {product.title}
                  </h5>
                  <p className="card-text text-danger">
                    NT$ {product.price.toLocaleString()}
                  </p>
                </div>
                <NavLink
                  to={`/product/${product.id}`}
                  className="stretched-link"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Products;
