import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

function SingleProduct() {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState(null);

  useEffect(() => {
    const getSingleProduct = async () => {
      try {
        const res = await axios.get(
          `${BASE_URL}/api/${API_PATH}/product/${id}`,
        );
        setSingleProduct(res.data.product);
      } catch (error) {
        console.log(error.response || error.message);
      }
    };

    if (id) getSingleProduct(); // 確保 id 存在才打 API
  }, [id]);

  //加入購物車
  const addCart = async (id, qty = 1) => {
    try {
      const data = {
        product_id: id,
        qty,
      };
      const response = await axios.post(`${BASE_URL}/api/${API_PATH}/cart`, {
        data,
      });
      console.log(response.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  if (!singleProduct)
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ width: "100%", height: "80vh" }}
      >
        <div
          className="spinner-border"
          style={{ width: "10rem", height: "10rem" }}
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );

  return (
    <div className="container">
      <div className="row">
        <div className="col-7">
          <img
            src={singleProduct.imageUrl}
            alt={singleProduct.title}
            className="img-fluid"
          />
        </div>
        <div className="col-5">
          <div>
            <h1>{singleProduct.title}</h1>
            <p className="text-muted">{singleProduct.description}</p>
            <p className="fs-4 text-danger">NT$ {singleProduct.price}</p>
            <p className="fs-6" style={{ whiteSpace: "pre-line" }}>
              {singleProduct.attention}
            </p>
            <p>Quantity</p>
            <button
              type="button"
              className="btn btn-warning w-100"
              onClick={() => addCart(singleProduct.id)}
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
