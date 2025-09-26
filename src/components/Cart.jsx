import { useEffect, useState } from "react";
import axios from "axios";

const API_CART = "http://localhost:8080/api/cart";
const USER_ID = 1;

function Cart() {
  const [cart, setCart] = useState([]);
  const [successMsg, setSuccessMsg] = useState(""); // trạng thái thông báo

  const loadCart = () => {
    axios
      .get(`${API_CART}/${USER_ID}`)
      .then((res) => {
        setCart(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi tải giỏ hàng:", err);
      });
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQuantity = (id, newQty) => {
    axios
      .put(`${API_CART}/${id}?quantity=${newQty}`)
      .then(() => loadCart())
      .catch((err) => console.error("Lỗi khi cập nhật số lượng:", err));
  };

  const removeItem = (id) => {
    axios
      .delete(`${API_CART}/${id}`)
      .then(() => loadCart())
      .catch((err) => console.error("Lỗi khi xóa:", err));
  };

  const placeOrder = () => {
    const order = {
      user: { id: USER_ID },
    };

    axios
      .post("http://localhost:8080/api/orders", order)
      .then((res) => {
        setSuccessMsg(`Đặt hàng thành công! Mã đơn: ${res.data.id}`);
        loadCart();
      })
      .catch((err) => {
        console.error("Lỗi khi đặt hàng:", err);
        setSuccessMsg("Không thể đặt hàng!");
      });
  };

  return (
    <div className="container mt-4">
      <h2>Giỏ hàng</h2>

      {/* Thông báo dạng dropdown/alert */}
      {successMsg && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          {successMsg}
          <button
            type="button"
            className="btn-close"
            onClick={() => setSuccessMsg("")}
          ></button>
        </div>
      )}

      {cart.length === 0 ? (
        <p className="text-muted">Giỏ hàng trống</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Tổng</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id}>
                <td>{item.product?.name}</td>
                <td>{item.product?.price.toLocaleString()} VND</td>
                <td>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    className="form-control form-control-sm"
                    onChange={(e) =>
                      updateQuantity(item.id, parseInt(e.target.value))
                    }
                  />
                </td>
                <td>
                  {(item.product?.price * item.quantity).toLocaleString()} VND
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeItem(item.id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {cart.length > 0 && (
        <div className="mt-3">
          <button className="btn btn-success" onClick={placeOrder}>
            Đặt hàng
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
