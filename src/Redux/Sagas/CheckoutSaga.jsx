import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_CHECKOUT, CREATE_CHECKOUT_RED, DELETE_CHECKOUT, DELETE_CHECKOUT_RED, GET_CHECKOUT, GET_CHECKOUT_RED, UPDATE_CHECKOUT, UPDATE_CHECKOUT_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "checkout", action.payload)
        yield put({ type: CREATE_CHECKOUT_RED, payload: response })
    } catch (error) { console.error("Checkout create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "checkout")
        yield put({ type: GET_CHECKOUT_RED, payload: response })
    } catch (error) { console.error("Checkout fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "checkout", action.payload)
        yield put({ type: UPDATE_CHECKOUT_RED, payload: action.payload })
    } catch (error) { console.error("Checkout update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "checkout", action.payload)
        yield put({ type: DELETE_CHECKOUT_RED, payload: action.payload })
    } catch (error) { console.error("Checkout delete failed:", error) }
}

export default function* checkoutSaga() {
    yield takeEvery(CREATE_CHECKOUT, createSaga)
    yield takeEvery(GET_CHECKOUT, getSaga)
    yield takeEvery(UPDATE_CHECKOUT, updateSaga)
    yield takeEvery(DELETE_CHECKOUT, deleteSaga)
}
