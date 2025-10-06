import { type } from "@testing-library/user-event/dist/type";

export const addtoCart = (data) => {
  console.warn("actionCalled");
  return {
    type: "addCart",
    data: data,
  };
};
export const removefromCart = (data) => {
  console.warn("actionCalled");
  return {
    type: "removeCart",
    data: data,
  };
};

export const emptyCart = (data) => {
  console.warn("actionCalled");
  return {
    type: "emptyCart",
    data: data,
  };
};

export const productList = (data) => {
  return {
    type: "productList",
    data: data,
  };
};
export const setProductList = (data) => {
  return {
    type: "setProductList",
    data: data,
  };
};

export const searchProduct = (query) => {
  console.log(query, "query");
  return {
    type: "searchProduct",
    query,
  };
};
