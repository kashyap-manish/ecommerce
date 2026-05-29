import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_BRAND, CREATE_BRAND_RED, DELETE_BRAND, DELETE_BRAND_RED, GET_BRAND, GET_BRAND_RED, UPDATE_BRAND, UPDATE_BRAND_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "brand", action.payload)
        yield put({ type: CREATE_BRAND_RED, payload: response })
    } catch (error) { console.error("Brand create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "brand")
        yield put({ type: GET_BRAND_RED, payload: response })
    } catch (error) { console.error("Brand fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "brand", action.payload)
        yield put({ type: UPDATE_BRAND_RED, payload: action.payload })
    } catch (error) { console.error("Brand update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "brand", action.payload)
        yield put({ type: DELETE_BRAND_RED, payload: action.payload })
    } catch (error) { console.error("Brand delete failed:", error) }
}

export default function* brandSaga() {
    yield takeEvery(CREATE_BRAND, createSaga)
    yield takeEvery(GET_BRAND, getSaga)
    yield takeEvery(UPDATE_BRAND, updateSaga)
    yield takeEvery(DELETE_BRAND, deleteSaga)
}
