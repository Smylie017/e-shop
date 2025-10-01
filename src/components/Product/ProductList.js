import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtoCart, removefromCart } from "../../redux/action";
import DeleteIcon from "@mui/icons-material/Delete";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { IconButton } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const ProductList = () => {
  const products = useSelector((state) => state.productData);
  const dispatch = useDispatch();
  console.log(products, "products");
  return (
    <div style={styles.wrapper}>
      {products.map((product) => (
        <div key={product.id} style={styles.card}>
          <img src={product.image} alt={product.name} style={styles.image} />
          <div style={styles.body}>
            <h3 style={styles.title}>{product.name}</h3>
            <p style={styles.text}>
              {product.category} • {product.brand}
            </p>
            <p style={styles.text}>Color: {product.color}</p>
            <p style={styles.price}>₹{product.price.toLocaleString()}</p>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <button
                  style={styles.button}
                  onClick={() => dispatch(addtoCart(product))}
                >
                  Buy Now
                </button>
              </div>
              <div>
                <button
                  style={{ background: "none", border: "none" }}
                  onClick={() => dispatch(addtoCart(product))}
                >
                  {" "}
                  <IconButton>
                    <AddShoppingCartIcon fontSize="16" />
                  </IconButton>
                </button>
                <button
                  style={{ background: "none", border: "none" }}
                  onClick={() => dispatch(removefromCart(product.id))}
                >
                  {" "}
                  <IconButton>
                    <DeleteIcon fontSize="16" />
                  </IconButton>
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Inline CSS styles
const styles = {
  wrapper: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    padding: "40px",
    backgroundColor: "#f5f5f5",
  },
  card: {
    width: "280px",
    borderRadius: "12px",
    overflow: "hidden",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },
  body: {
    padding: "16px",
  },
  title: {
    fontSize: "1.1rem",
    fontWeight: "600",
    marginBottom: "4px",
  },
  text: {
    fontSize: "0.9rem",
    color: "#555",
    marginBottom: "6px",
  },
  price: {
    fontSize: "1rem",
    fontWeight: "bold",
    color: "#2e7d32",
    marginBottom: "10px",
  },
  button: {
    padding: "8px 16px",
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
};

export default ProductList;
