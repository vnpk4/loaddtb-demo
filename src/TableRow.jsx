import {useState} from "react";

export const TableRow = ({product, deleteFunction,editFunction}) =>
{
    const {id,name,price,category_id} = product
    const [ten,setTenMoi] = useState(name);
    const [gia,setGiaMoi] = useState(price);
    const [state, setState] = useState(true);


    return (

        <tr key={id}>
            <td>{id}</td>
            {/* Lưu ý: Dựa vào JSON bạn gửi lúc trước, tên SP nằm ở p.name và giá ở p.price */}
            {state ? <td>{ten}</td> : <td><input
                type={"text"}
                value={ten}
                onChange={(e) => setTenMoi(e.target.value)}/></td>}
            {state ? <td>{gia} VNĐ</td> : <td><input
                type={"number"}
                value={gia}
                onChange={(e) => setGiaMoi(e.target.value)}/></td>}
            <td>
                {/*/!* Các nút hành động *!/*/}
                <button style={{ marginRight: '5px', backgroundColor: '#17a2b8', color: 'white', border: 'none', padding: '5px 10px' }}>
                    👁️ Xem
                </button>
                {state ? <button onClick={() => {setState(!state)}} style={{ marginRight: '5px', backgroundColor: '#ffc107', color: 'black', border: 'none', padding: '5px 10px' }}>
                    ✏️ Sửa
                </button> : <button
                    onClick={() => {setState(!state);
                        editFunction(id,ten,gia)}}
                    style={{ marginRight: '5px', backgroundColor: '#ffc107', color: 'black', border: 'none', padding: '5px 10px' }}

                    >
                    💾 Lưu
                </button>}

                <button
                    onClick={() => deleteFunction(id)}
                    style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px' }}
                >
                    ✖ Xóa
                </button>
            </td>
        </tr>
    )
}
