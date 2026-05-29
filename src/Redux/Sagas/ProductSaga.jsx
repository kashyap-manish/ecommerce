import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_PRODUCT, CREATE_PRODUCT_RED, DELETE_PRODUCT, DELETE_PRODUCT_RED, GET_PRODUCT, GET_PRODUCT_RED, UPDATE_PRODUCT, UPDATE_PRODUCT_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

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
    yield takeEvery(UPDATE_PRODUCT, updateSaga)
    yield takeEvery(DELETE_PRODUCT, deleteSaga)
}
