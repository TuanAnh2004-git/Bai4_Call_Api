import { useEffect, useState } from "react";
import axios from "axios";

const API_ORDERS = "http://localhost:8080/api/orders/user";
const USER_ID = 1;

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get(`${API_ORDERS}/${USER_ID}`)
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Lỗi khi tải đơn hàng:", err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Đơn hàng của tôi</h2>

      {Array.isArray(orders) && orders.length > 0 ? (
        orders.map((o) => (
          <div className="card mb-3 shadow-sm" key={o.id}>
            <div className="card-header d-flex justify-content-between">
              <span>
                <strong>Đơn #{o.id}</strong> | Ngày đặt:{" "}
                {o.orderDate || "Chưa có"}
              </span>
              <span
                className={`badge ${
                  o.status ? "bg-warning text-dark" : "bg-success"
                }`}
              >
                {o.status ? "Đang xử lý" : "Hoàn thành"}
              </span>
            </div>
            <div className="card-body p-0">
              {o.orderDetails && o.orderDetails.length > 0 ? (
                <table className="table table-bordered mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Giá</th>
                      <th>Số lượng</th>
                      <th>Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {o.orderDetails.map((d) => (
                      <tr key={d.id}>
                        <td>{d.product?.name}</td>
                        <td>{d.product?.price.toLocaleString()} VND</td>
                        <td>{d.quantity}</td>
                        <td>
                          {(d.product?.price * d.quantity).toLocaleString()} VND
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="p-3 text-muted">Không có sản phẩm nào</p>
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="alert alert-info">Bạn chưa có đơn hàng nào.</div>
      )}
    </div>
  );
}

export default MyOrders;
