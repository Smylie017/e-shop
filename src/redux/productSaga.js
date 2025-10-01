import { data } from "react-router-dom";
import { takeEvery, put } from "redux-saga/effects";

function* getProductData() {
  let data = yield fetch("http://localhost:3035/product");
  data = yield data.json();
  yield put({ type: "setProductList", data });
}
function* getSearchedProduct(data) {
  let results = yield fetch(`http://localhost:3035/product?q=${data.query}`);
  results = yield data.json();
  yield put({ type: "setProductList", results });
}
function* productSaga() {
  yield takeEvery("productList", getProductData);
  yield takeEvery("search", getSearchedProduct);
}

export default productSaga;
