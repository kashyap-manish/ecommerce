import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_CART, CREATE_CART_RED, DELETE_CART, DELETE_CART_RED, GET_CART, GET_CART_RED, UPDATE_CART, UPDATE_CART_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "cart", action.payload)
        yield put({ type: CREATE_CART_RED, payload: response })
    } catch (error) { console.error("Cart create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "cart")
        yield put({ type: GET_CART_RED, payload: response })
    } catch (error) { console.error("Cart fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "cart", action.payload)
        yield put({ type: UPDATE_CART_RED, payload: action.payload })
    } catch (error) { console.error("Cart update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "cart", action.payload)
        yield put({ type: DELETE_CART_RED, payload: action.payload })
    } catch (error) { console.error("Cart delete failed:", error) }
}

export default function* cartSaga() {
    yield takeEvery(CREATE_CART, createSaga)
    yield takeEvery(GET_CART, getSaga)
    yield takeEvery(UPDATE_CART, updateSaga)
    yield takeEvery(DELETE_CART, deleteSaga)
}
