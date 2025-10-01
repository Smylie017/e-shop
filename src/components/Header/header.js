import React, { useState } from "react";
import "./styles.css";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { searchProduct } from "../../redux/action";
import { useDispatch } from "react-redux";

export default function Header() {
  const itemCount = useSelector((state) => state.cartData);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onclickcart = () => {
    navigate("/cart");
  };

  return (
    <div>
      <div className="header">
        <Link to="/" style={{ textDecoration: "none" }}>
          <h2>E-shop</h2>
        </Link>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search Product"
            onChange={(event) => {
              dispatch(searchProduct(event.target.value));
            }}
          ></input>
        </div>

        <div>
          <IconButton onClick={onclickcart}>
            <ShoppingCartIcon fontSize="14" />
            <span className="countBg">{itemCount.length}</span>
          </IconButton>
        </div>
      </div>
    </div>
  );
}
