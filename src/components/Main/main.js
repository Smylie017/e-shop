import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { productList } from "../../redux/action";
import ProductList from "../Product/ProductList";

export default function Main() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(productList());
  }, []);
  return (
    <div>
      {/* <button onClick={() => dispatch(emptyCart(data))}>Empty</button> */}
      <ProductList />
    </div>
  );
}
