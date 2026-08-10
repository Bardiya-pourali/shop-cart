import { useEffect, useState } from "react";
import Button from "../button/Button";
import { getProduct } from "../../services/api";
import { IProduct } from "../../types/server";
import { Link } from "react-router-dom";
import { useShoppingCartContext } from "../../context/ShoppingCartContext";


interface ICartItem{
  id:number;
  qty:number;
}

const CartItem = ({id,qty}:ICartItem) => {
  const [product,setProduct]=useState<IProduct>();
  const{handelIncreseProductQty,handelDecreseProductQty,handleRemoveProduct}=useShoppingCartContext()


  useEffect(() => {
    getProduct(id).then((data) => {
      setProduct(data)
    });
  }, []);


  return (
    <div className="flex flex-row-reverse mt-4 border-b pb-8">
    <Link to={`/product/${id}`}>
      <img
        className="w-48 "
        src={product?.image}
        alt=""
        />
        </Link>

      <div className="mr-4 w-full  flex-col  content-end">
        <h3 className="text-right  text-sm md:text-base lg:text-lg">{product?.title}</h3>
      
        <h3 className="text-right  mt-8  text-sm md:text-base">{product?.price} :قیمت</h3>

        <div className="ml-10 mt-10 ">
        <Button onClick={()=>handleRemoveProduct(id)}  className="mr-2" variant="danger">حذف</Button>
        <Button onClick={()=>handelIncreseProductQty(id)}   variant="primary">+</Button>
         <span className="mx-2">{qty}</span>
        <Button onClick={()=>handelDecreseProductQty(id)}   variant="primary">-</Button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
