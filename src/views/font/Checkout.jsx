import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { Oval } from "react-loader-spinner";
import * as bootstrap from "bootstrap";
import SigleProductModal from "../../components/SingleProductModal";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

function Checkout() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [singleProduct, setSingleProduct] = useState(null);
  const [loadingCartId, setLoadingCartId] = useState(null);
  const [loadingProductId, setLoadingProductId] = useState(null);
  const productModalRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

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
    const getCart = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
        setCart(response.data.data);
      } catch (error) {
        console.log(error.response);
      }
    };
    getCart();

    productModalRef.current = new bootstrap.Modal("#productModal", {
      keyboard: false,
    });

    // Modal 關閉時移除焦點
    document
      .querySelector("#productModal")
      .addEventListener("hide.bs.modal", () => {
        if (document.activeElement instanceof HTMLElement) {
          document.activeElement.blur();
        }
      });
  }, []);

  //加入購物車
  const addCart = async (id, qty = 1) => {
    setLoadingCartId(id);
    try {
      const data = {
        product_id: id,
        qty,
      };
      const response = await axios.post(`${BASE_URL}/api/${API_PATH}/cart`, {
        data,
      });
      const getresponse = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
      setCart(getresponse.data.data);
    } catch (error) {
      console.log(error.response);
    } finally {
      setLoadingCartId(null);
    }
  };

  //更新購物車
  const updateCart = async (cartId, product_id, qty = 1) => {
    try {
      const data = {
        product_id: product_id,
        qty,
      };
      const response = await axios.put(
        `${BASE_URL}/api/${API_PATH}/cart/${cartId}`,
        { data },
      );

      const getCart = async () => {
        try {
          const response = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
          setCart(response.data.data);
        } catch (error) {
          console.log(error.response);
        }
      };
      getCart();
    } catch (error) {
      console.log(error.response);
    }
  };

  //刪除購物車單一商品
  const delSingleCart = async (cartId) => {
    try {
      const response = await axios.delete(
        `${BASE_URL}/api/${API_PATH}/cart/${cartId}`,
      );

      const getCart = async () => {
        try {
          const response = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
          setCart(response.data.data);
        } catch (error) {
          console.log(error.response);
        }
      };
      getCart();
    } catch (error) {
      console.log(error.response);
    }
  };

  const onSubmit = async (formData) => {
    console.log(formData);
    try {
      const data = {
        user: formData,
        message: formData.message,
      };
      await axios.post(`${BASE_URL}/api/${API_PATH}/order`, {
        data,
      });
      const getCartRes = await axios.get(`${BASE_URL}/api/${API_PATH}/cart`);
      setCart(getCartRes.data.data);
    } catch (error) {
      console.log(error.response);
    }
  };

  const getSingleProduct = async (id) => {
    setLoadingProductId(id);
    try {
      const res = await axios.get(`${BASE_URL}/api/${API_PATH}/product/${id}`);
      setSingleProduct(res.data.product);
    } catch (error) {
      console.log(error.response || error.message);
    } finally {
      setLoadingProductId(null);
    }

    productModalRef.current.show();
  };

  const closeModal = () => {
    productModalRef.current.hide();
  };

  return (
    <>
      <div className="container">
        {/* 產品列表 */}
        <table className="table align-middle">
          <thead>
            <tr>
              <th>圖片</th>
              <th>商品名稱</th>
              <th>價格</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td style={{ width: "200px" }}>
                  <div
                    style={{
                      height: "100px",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundImage: `url(${product.imageUrl})`,
                    }}
                  ></div>
                </td>
                <td>{product.title}</td>
                <td>
                  <del className="h6">
                    原價：{product.origin_price.toLocaleString()}
                  </del>
                  <div className="h5">
                    特價：{product.price.toLocaleString()}
                  </div>
                </td>
                <td>
                  <div className="btn-group btn-group-sm">
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => getSingleProduct(product.id)}
                      disabled={loadingProductId === product.id}
                    >
                      {loadingProductId === product.id ? (
                        <Oval height={16} width={80} />
                      ) : (
                        "查看更多"
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger"
                      onClick={() => addCart(product.id)}
                      disabled={loadingCartId === product.id}
                    >
                      {loadingCartId === product.id ? (
                        <Oval height={16} width={80} />
                      ) : (
                        "加到購物車"
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="d-flex flex-column justify-content-center align-items-center">
          <h1 className="mb-3">Cart</h1>
          <div className="w-100">
            <table className="table table-hover">
              <thead>
                <tr className="text-center">
                  <th scope="col">商品圖片</th>
                  <th scope="col">商品名稱</th>
                  <th scope="col">數量</th>
                  <th scope="col">單價</th>
                  <th scope="col">刪除</th>
                </tr>
              </thead>
              <tbody>
                {cart?.carts?.map((cartItem) => (
                  <tr className="align-middle" key={cartItem.id}>
                    {/* 圖片 */}
                    <td className="fixed" style={{ width: "120px" }}>
                      <img
                        src={cartItem.product.imageUrl}
                        alt={cartItem.product.title}
                        className="img-fluid"
                      />
                    </td>

                    {/* 商品名稱 */}
                    <td className="product-name">{cartItem.product.title}</td>

                    {/* 數量 */}
                    <td className="fixed" style={{ width: "200px" }}>
                      <div className="btn-group" role="group">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            updateCart(
                              cartItem.id,
                              cartItem.product_id,
                              Math.max(cartItem.qty - 1, 1),
                            )
                          }
                        >
                          −
                        </button>
                        <input
                          type="text"
                          className="form-control form-control-sm text-center quantity-input"
                          value={cartItem.qty}
                          onChange={(e) =>
                            updateCart(
                              cartItem.id,
                              cartItem.product_id,
                              Number(e.target.value),
                            )
                          }
                        />
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() =>
                            updateCart(
                              cartItem.id,
                              cartItem.product_id,
                              cartItem.qty + 1,
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </td>

                    {/* 單價 */}
                    <td className="fixed" style={{ width: "200px" }}>
                      NT$ {cartItem.product.price.toLocaleString()}
                    </td>

                    {/* 刪除 */}
                    <td className="fixed" style={{ width: "200px" }}>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => delSingleCart(cartItem.id)}
                      >
                        <i className="bi bi-trash3"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td className="text-end" colSpan="5">
                    總計 NT$ {(cart?.final_total || 0).toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
        {/* 訂單資訊 */}
        <div className="my-5 row justify-content-center">
          <form className="col-md-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control"
                placeholder="請輸入 Email"
                defaultValue="test@gamil.com"
                {...register("email", {
                  required: "請輸入 Email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email 格式不正確",
                  },
                })}
              />
              {errors.email && (
                <p className="text-danger">{errors.email.message}</p>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                收件人姓名
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-control"
                placeholder="請輸入姓名"
                defaultValue="凱東"
                {...register("name", {
                  required: "請輸入姓名",
                  minLength: {
                    value: 2,
                    message: "姓名至少 2 個字",
                  },
                })}
              />
              {errors.name && (
                <p className="text-danger">{errors.name.message}</p>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="tel" className="form-label">
                收件人電話
              </label>
              <input
                id="tel"
                name="tel"
                type="tel"
                className="form-control"
                placeholder="請輸入電話"
                defaultValue="0912345678"
                {...register("tel", {
                  required: "請輸入電話",
                  minLength: { value: 8, message: "電話至少 8 碼" },
                  pattern: {
                    value: /^\d+$/,
                    message: "電話僅能輸入數字",
                  },
                })}
              />
              {errors.tel && (
                <p className="text-danger">{errors.tel.message}</p>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">
                收件人地址
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className="form-control"
                placeholder="請輸入地址"
                defaultValue="臺北市信義區信義路5段7號"
                {...register("address", {
                  required: "請輸入地址",
                })}
              />
              {errors.address && (
                <p className="text-danger">{errors.address.message}</p>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                留言
              </label>
              <textarea
                id="message"
                className="form-control"
                cols="30"
                rows="10"
                {...register("message")}
              ></textarea>
            </div>
            <div className="text-end">
              <Link to="/cart" className="btn btn-outline-primary me-2">
                回上一頁
              </Link>
              <button className="btn btn-outline-success">送出訂單</button>
            </div>
          </form>
        </div>
        <SigleProductModal
          product={singleProduct}
          addCart={addCart}
          closeModal={closeModal}
        />
      </div>
    </>
  );
}

export default Checkout;
