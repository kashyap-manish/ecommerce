import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_WISHLIST, CREATE_WISHLIST_RED, DELETE_WISHLIST, DELETE_WISHLIST_RED, GET_WISHLIST, GET_WISHLIST_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "wishlist", action.payload)
        yield put({ type: CREATE_WISHLIST_RED, payload: response })
    } catch (error) { console.error("Wishlist create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "wishlist")
        yield put({ type: GET_WISHLIST_RED, payload: response })
    } catch (error) { console.error("Wishlist fetch failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "wishlist", action.payload)
        yield put({ type: DELETE_WISHLIST_RED, payload: action.payload })
    } catch (error) { console.error("Wishlist delete failed:", error) }
}

export default function* wishlistSaga() {
    yield takeEvery(CREATE_WISHLIST, createSaga)
    yield takeEvery(GET_WISHLIST, getSaga)
    yield takeEvery(DELETE_WISHLIST, deleteSaga)
}
