export const productData = (data = [], action) => {
  switch (action.type) {
    case "setProductList":
      return [...action.data];
    default:
      return data;
  }
};
