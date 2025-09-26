import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8080/api/categories";

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // Load danh mục
  const loadCategories = () => {
    axios
      .get(API)
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Lỗi khi tải danh mục:", err));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Thêm mới
  const addCategory = () => {
    if (!name.trim()) return;
    axios
      .post(API, { name, status: "active" })
      .then(() => {
        setName("");
        loadCategories();
      })
      .catch((err) => console.error("Lỗi khi thêm:", err));
  };

  // Cập nhật
  const updateCategory = (id) => {
    axios
      .put(`${API}/${id}`, { name })
      .then(() => {
        setName("");
        setEditId(null);
        loadCategories();
      })
      .catch((err) => console.error("Lỗi khi cập nhật:", err));
  };

  // Cập nhật trạng thái
  const toggleStatus = (c) => {
    const newStatus = c.status === "active" ? "inactive" : "active";
    axios
      .put(`${API}/${c.id}/status?status=${newStatus}`)
      .then(() => loadCategories())
      .catch((err) => console.error("Lỗi khi đổi trạng thái:", err));
  };

  return (
    <div className="container mt-4">
      <h2>Quản lý danh mục</h2>

      {/* Form thêm/sửa */}
      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Tên danh mục"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {editId ? (
          <button
            className="btn btn-warning"
            onClick={() => updateCategory(editId)}
          >
            Cập nhật
          </button>
        ) : (
          <button className="btn btn-primary" onClick={addCategory}>
            Thêm
          </button>
        )}
      </div>

      {/* Danh sách */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Tên</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {categories.length > 0 ? (
            categories.map((c, i) => (
              <tr key={c.id}>
                <td>{i + 1}</td>
                <td>{c.name}</td>
                <td>
                  <span
                    className={`badge ${
                      c.status === "active" ? "bg-success" : "bg-secondary"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-info me-2"
                    onClick={() => {
                      setName(c.name);
                      setEditId(c.id);
                    }}
                  >
                    Sửa
                  </button>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => toggleStatus(c)}
                  >
                    Đổi trạng thái
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                Chưa có danh mục nào
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CategoryList;
