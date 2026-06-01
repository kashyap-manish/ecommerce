import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_PRODUCT, CREATE_PRODUCT_RED, DELETE_PRODUCT, DELETE_PRODUCT_RED, GET_FAKESTORE_PRODUCTS, GET_PRODUCT, GET_PRODUCT_RED, UPDATE_PRODUCT, UPDATE_PRODUCT_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

async function fetchFakestoreProducts() {
    const res = await fetch("https://fakestoreapi.com/products")
    const data = await res.json()
    return data.map((p) => ({
        id: String(p.id),
        name: p.title,
        maincategory: p.category,
        brand: "FakeStore",
        color: "-",
        basePrice: p.price,
        finalPrice: p.price,
        discount: 0,
        pic: [p.image],
        active: true,
        isFakeStore: true,
    }))
}

function* getFakestoreSaga() {
    try {
        let response = yield call(fetchFakestoreProducts)
        yield put({ type: GET_PRODUCT_RED, payload: response })
    } catch (error) { console.error("Fakestore fetch failed:", error) }
}

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "product", action.payload)
        yield put({ type: CREATE_PRODUCT_RED, payload: response })
    } catch (error) { console.error("Product create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "product")
        yield put({ type: GET_PRODUCT_RED, payload: response })
    } catch (error) { console.error("Product fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "product", action.payload)
        yield put({ type: UPDATE_PRODUCT_RED, payload: action.payload })
    } catch (error) { console.error("Product update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "product", action.payload)
        yield put({ type: DELETE_PRODUCT_RED, payload: action.payload })
    } catch (error) { console.error("Product delete failed:", error) }
}

export default function* productSaga() {
    yield takeEvery(CREATE_PRODUCT, createSaga)
    yield takeEvery(GET_PRODUCT, getSaga)
    yield takeEvery(GET_FAKESTORE_PRODUCTS, getFakestoreSaga)
    yield takeEvery(UPDATE_PRODUCT, updateSaga)
    yield takeEvery(DELETE_PRODUCT, deleteSaga)
}
