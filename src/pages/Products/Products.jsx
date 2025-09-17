import { useState } from 'react'
import { DataGrid } from '@mui/x-data-grid';
import { Link } from 'react-router-dom'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import { products } from '../../datas';

import './Products.css'

export default function Products() {

  const [ProductsDatas, setProductsDatas] = useState(products)

  const ProductsDelete = ProductsID  => {
    setProductsDatas(ProductsDatas.filter(Products => Products.id != ProductsID))
  }

  const columns = [
    {
      field: 'id',
      headerName: 'Id',
      width: 90
    },
    {
      field: 'title',
      headerName: 'Name',
      width: 200,
      renderCell: (params) => {
        return (
          <Link to={`/products/${params.row.id}`} className="link">
            <div className='userListUser'>
              <img src={params.row.avatar} className="userListImg" />
              {params.row.title}
            </div>
          </Link>
        )
      }
    },
   
    {
      field: 'price',
      headerName: 'Price',
      width: 120
    },
   
    {
      field: 'action',
      headerName: 'Action',
      width: 150,
      renderCell: (params) => {
        return (
          <>
           <div className="itemholder">
             <Link to={`/products/${params.row.id}`} className="link">
              <button className='userListEdit'>ShowMore</button>
            </Link>
            <DeleteOutlineIcon
              className="userListDelete"
              onClick={() => ProductsDelete(params.row.id)}
            />
           </div>
          </>
        )
      }
    }
  ]

  return (
    <div className='userList'>
      <DataGrid
        rows={ProductsDatas}
        columns={columns}
        disableSelectionOnClick
        pageSize={4}
        
      />
    </div>
  );
}

