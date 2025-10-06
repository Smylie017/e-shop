import { data } from "react-router-dom";
import { takeEvery, put } from "redux-saga/effects";

function* getProductData() {
  let data = yield fetch("http://localhost:3035/product");
  data = yield data.json();
  yield put({ type: "setProductList", data });
}
function* getSearchedProduct(data) {
  console.log(data, "searhc data saga");
  let results = yield fetch(`http://localhost:3035/product?q=${data.query}`);
  results = yield results.json();
  console.log(results, "results");
  yield put({ type: "setProductList", data: results });
}
function* productSaga() {
  yield takeEvery("productList", getProductData);
  yield takeEvery("searchProduct", getSearchedProduct);
}

export default productSaga;
