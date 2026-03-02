import axios from "axios";
import { useState, useRef, useEffect } from "react";
import * as bootstrap from "bootstrap";
import ProductModal from "../../components/ProductModal";
import Pagination from "../../components/Pagination";
import { useDispatch } from "react-redux";
import { createAsyncMessage } from "../../slice/messageSlice";

// 設定API
const BASE_URL = import.meta.env.VITE_BASE_URL;
const API_PATH = import.meta.env.VITE_API_PATH;

const INITIAL_TEMPLATE_DATA = {
  id: "",
  title: "",
  category: "",
  origin_price: "",
  price: "",
  unit: "",
  description: "",
  content: "",
  attention: "",
  is_enabled: false,
  imageUrl: "",
  imagesUrl: [],
};

function ProductList() {
  // 產品資料狀態
  const [products, setProducts] = useState([]);
  // 目前選中的產品
  const [templateProduct, setTemplateProduct] = useState(INITIAL_TEMPLATE_DATA);
  const [modalType, setModalType] = useState("");
  const [pagination, setPagination] = useState({});
  const productModalRef = useRef(null);
  const dispatch = useDispatch();

  const handleModalInputChange = (event) => {
    const { value, name, checked, type } = event.target;
    setTemplateProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleModalImageChange = (index, value) => {
    setTemplateProduct((prev) => {
      const newImage = [...prev.imagesUrl];
      newImage[index] = value;
      return {
        ...prev,
        imagesUrl: newImage,
      };
    });
  };

  const handleAddImage = () => {
    setTemplateProduct((prev) => {
      const newImage = [...prev.imagesUrl];
      newImage.push("");
      return {
        ...prev,
        imagesUrl: newImage,
      };
    });
  };

  const handleRemoveImage = () => {
    setTemplateProduct((prev) => {
      const newImage = [...prev.imagesUrl];
      newImage.pop();
      return {
        ...prev,
        imagesUrl: newImage,
      };
    });
  };

  // 取得產品
  const handleProducts = async (page = 1) => {
    try {
      const productsRes = await axios.get(
        `${BASE_URL}/api/${API_PATH}/admin/products?page=${page}`,
      );
      setProducts(productsRes.data.products);
      setPagination(productsRes.data.pagination);
    } catch (error) {
      console.log(error.message);
      dispatch(createAsyncMessage(error.response.data));
    }
  };

  const updateProduct = async (id) => {
    let url = `${BASE_URL}/api/${API_PATH}/admin/product`;
    let method = "post";

    if (modalType === "edit") {
      url = `${BASE_URL}/api/${API_PATH}/admin/product/${id}`;
      method = "put";
    }

    const productData = {
      data: {
        ...templateProduct,
        origin_price: Number(templateProduct.origin_price),
        price: Number(templateProduct.price),
        is_enabled: templateProduct.is_enabled ? 1 : 0,
        imagesUrl: [...templateProduct.imagesUrl.filter((url) => url !== "")],
      },
    };

    try {
      const response = await axios[method](url, productData);
      console.log(response.data);
      dispatch(createAsyncMessage(response.data));
      handleProducts();
      closeModal();
    } catch (error) {
      console.log(error.message);
    }
  };

  const delProduct = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/api/${API_PATH}/admin/product/${id}`);
      handleProducts();
      closeModal();
    } catch (error) {
      console.log(error.message);
    }
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file-to-upload", file);
      const uploadImageRes = await axios.post(
        `${BASE_URL}/api/${API_PATH}/admin/upload`,
        formData,
      );
      setTemplateProduct((pre) => ({
        ...pre,
        imageUrl: uploadImageRes.data.imageUrl,
      }));
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    productModalRef.current = new bootstrap.Modal("#productModal", {
      keyboard: false,
    });

    handleProducts();
  }, []);

  const openMadal = (type, product) => {
    setModalType(type);
    setTemplateProduct({
      ...INITIAL_TEMPLATE_DATA,
      ...product,
    });
    productModalRef.current.show();
  };

  const closeModal = () => {
    productModalRef.current.hide();
  };

  return (
    <>
      <div className="container text-center">
        <h2>產品列表</h2>
        {/* 新增產品按鈕 */}
        <div className="text-end mt-4">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => openMadal("create", INITIAL_TEMPLATE_DATA)}
          >
            建立新的產品
          </button>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th scope="col">分類</th>
              <th scope="col">產品名稱</th>
              <th scope="col">原價</th>
              <th scope="col">售價</th>
              <th scope="col">是否啟用</th>
              <th scope="col">編輯</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.category}</td>
                <th scope="row">{product.title}</th>
                <td>{product.origin_price}</td>
                <td>{product.price}</td>
                <td className={`${product.is_enabled && "text-success"}`}>
                  {product.is_enabled ? "啟用" : "未啟用"}
                </td>
                <td>
                  <div
                    className="btn-group"
                    role="group"
                    aria-label="Basic example"
                  >
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => openMadal("edit", product)}
                    >
                      編輯
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => openMadal("delete", product)}
                    >
                      刪除
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination pagination={pagination} onChangePage={handleProducts} />
      </div>

      <ProductModal
        modalType={modalType}
        templateProduct={templateProduct}
        productModalRef={productModalRef}
        handleAddImage={handleAddImage}
        handleModalImageChange={handleModalImageChange}
        handleModalInputChange={handleModalInputChange}
        handleRemoveImage={handleRemoveImage}
        updateProduct={updateProduct}
        uploadImage={uploadImage}
        delProduct={delProduct}
        closeModal={closeModal}
      />
    </>
  );
}

export default ProductList;
