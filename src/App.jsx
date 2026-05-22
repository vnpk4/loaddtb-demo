import React, {useEffect, useState} from 'react';
import {getApi} from "./util/api_helper.js";
import { useNavigate, Routes, Route } from 'react-router-dom';
import {TableRow} from "./TableRow.jsx";
const App = () =>
{
    const [danhSach, setDanhSach] = useState([]);
    const [ten,setTenMoi] = useState([]);
    const [gia,setGiaMoi] = useState([]);
    const [keyword, setKeyword] = useState([]);
    const [signal, setSignal] = useState(true);

    useEffect(() => {
        getApi().then((data)=>
        {
            setDanhSach(data.content)
        })
    }, [signal])

    const xoaSanPham = async (id) => {
    const response = await fetch(`http://localhost:8080/products/${id}`,
          {
              method: 'DELETE'
          })
        if(response.ok)
        {
            setSignal(!signal)
            alert("Xóa thành công!")
        }
        else
            alert("Xóa chưa thành công!")
  }
  const themSanPham = async () =>
  {
      const newStuff =
          {
              name: ten,
              price: Number(gia),
              categoryId: 1,
          }

      const response = await fetch('http://localhost:8080/products',
          {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify(newStuff)
          })
      if(response.ok)
      {
          alert("Thêm thành công!");
          setSignal(!signal);
      }
      else
          alert("Chưa thêm được!")

  }
  const suaSanPham = async (id, newName, newPrice) =>
  {
      const editedStuff =
          {
              name: newName,
              price: newPrice,
              categoryId: 1,
          }
      const response = await fetch(`http://localhost:8080/products/${id}`,
          {
              method: 'PUT',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify(editedStuff)
          })
      if(response.ok)
      {
          alert("Sửa thành công!");
          setSignal(!signal);
      }
      else
          alert("Chưa sủa được!")
  }
  const timSanPham = async (kw) =>
  {
      const response = await fetch(`http://localhost:8080/products/search?keyword=${kw}`,
      {
          method: 'GET',
      })
      const data = await response.json()
      if(response.ok)
      {
          setDanhSach(data);
      }
      else
          alert("Lỗi!!")
  }
    const navigate = useNavigate();
    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Quản lý Sản phẩm</h2>

            {/* Thanh công cụ: Tìm kiếm và Thêm mới */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <div>
                    <input
                        onChange={(e)=>setKeyword(e.target.value)}
                        type="text" placeholder="Tìm kiếm..." style={{ padding: '5px' }} />
                    <button
                        onClick={() => timSanPham(keyword)}
                        style={{ padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none' }}>
                        🔍 Tìm
                    </button>
                </div>
                <button onClick={() => navigate('/add-product')}
                        style={{ padding: '5px 15px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
                    + Thêm Sản phẩm
                </button>
            </div>

            {/* Bảng dữ liệu */}
            <Routes>
                <Route path={"/"} element ={
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: '#f8f9fa' }}>
                <tr>
                    <th>Mã SP</th>
                    <th>Tên Sản phẩm</th>
                    <th>Giá</th>
                    <th>Hành động</th>
                </tr>
                </thead>
                <tbody>
                {/* Băng chuyền lặp dữ liệu */}
                {danhSach.map((p) => (
                    <TableRow product={p} deleteFunction={xoaSanPham} editFunction={suaSanPham} key={p.id}/>
                ))}
                </tbody>
            </table>}/>
                <Route
                    path="/add-product"
                    element={
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f3f4f6', margin: 0 }}>

                            <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px', textAlign: 'center' }}>

                                <h2 style={{ color: '#1f2937', marginBottom: '25px', fontFamily: 'sans-serif' }}>
                                    📦 THÊM SẢN PHẨM MỚI
                                </h2>

                                <input
                                    type="text"
                                    onChange={(e)=>setTenMoi(e.target.value)}
                                    placeholder="Nhập tên sản phẩm..."
                                    style={{ width: '100%', padding: '14px', marginBottom: '15px', borderRadius: '8px', border: '1px solid #d1d5db', boxSizing: 'border-box', fontSize: '15px', outline: 'none' }}
                                />

                                <input
                                    type="number"
                                    onChange={(e)=>setGiaMoi(e.target.value)}
                                    placeholder="Nhập giá sản phẩm..."
                                    style={{ width: '100%', padding: '14px', marginBottom: '25px', borderRadius: '8px', border: '1px solid #d1d5db', boxSizing: 'border-box', fontSize: '15px', outline: 'none' }}
                                />

                                <button
                                    onClick={()=>themSanPham()}
                                    style={{ backgroundColor: '#3b82f6', color: 'white', padding: '14px 24px', border: 'none', borderRadius: '8px', cursor: 'pointer', width: '100%', fontWeight: 'bold', fontSize: '16px', transition: '0.3s' }}
                                >
                                    Lưu Sản Phẩm
                                </button>

                                <div style={{ marginTop: '15px' }}>
                                    <button
                                        onClick={() => navigate('/')}
                                        style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', textDecoration: 'underline' }}>
                                        Quay lại danh sách
                                    </button>
                                </div>

                            </div>
                        </div>
                    }
                />
            </Routes>
        </div>
    );
}
export default App;