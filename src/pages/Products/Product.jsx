import { Link } from 'react-router-dom'
import Chart from './../../components/Chart/Chart'
import { productsData } from '../../datas'
import { useParams } from 'react-router-dom'
import './Product.css'

export default function Product() {
  const params = useParams()
  const product = productsData.find(product => product.id == params.id)
  return (
    <div className='product'>

        <div className='productTitleContainer'>
            <h1 className='productTitle'>Product</h1>
            
        </div>

        <div className="productTop">

          <div className="productTopLeft">
            <Chart title="Sale In Month" data={productsData} dataKey='sales' />
          </div>

          <div className="productTopRight">
            <div className="productInfoTop">
              <img src={product.img} alt=" LapTop" className='productInfoImg' />
              <span className='productName'>{product.title}Laptop</span>
            </div>

            <div className="productInfoBottom">
              <div className="productInfoItem">
                <div className="productInfoKey">ID: </div>
                <div className="productInfoValue">{product.id}</div>
              </div>
              <div className="productInfoItem">
                <div className="productInfoKey">Name: </div>
                <div className="productInfoValue">{product.title}</div>
              </div>
              <div className="productInfoItem">
                <div className="productInfoKey">Sales: </div>
                <div className="productInfoValue">{product.sales}</div>
              </div>
              <div className="productInfoItem">
                <div className="productInfoKey">Active: </div>
                <div className="productInfoValue">{product.active}</div>
              </div>
              <div className="productInfoItem">
                <div className="productInfoKey">In Stock: </div>
                <div className="productInfoValue">{product.stock}</div>
              </div>
            </div>

          </div>

        </div>

    </div>
  )
}
