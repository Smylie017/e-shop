export const cartData = (data = [], action) => {
  console.log(action, "action");
  switch (action.type) {
    case "addCart":
      return [action.data, ...data];

    case "removeCart":
      const remainingItem = data.filter((item) => item.id !== action.data);
      return [...remainingItem];

    case "emptyCart":
      return [];

    default:
      return data;
  }
};
