import React from "react";
import { useEffect } from "react";
import Header from "../Header/header";
import { useDispatch } from "react-redux";
import {
  addtoCart,
  removefromCart,
  emptyCart,
  productList,
} from "../../redux/action";
import ProductList from "../Product/ProductList";

export default function Main() {
  const dispatch = useDispatch();

  const data = {
    name: "Rahul",
    relation: "bro",
  };

  useEffect(() => {
    dispatch(productList());
  }, []);
  return (
    <div>
      <button onClick={() => dispatch(emptyCart(data))}>Empty</button>
      <ProductList />
    </div>
  );
}
