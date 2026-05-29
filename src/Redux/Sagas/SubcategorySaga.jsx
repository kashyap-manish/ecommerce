import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_SUBCATEGORY, CREATE_SUBCATEGORY_RED, DELETE_SUBCATEGORY, DELETE_SUBCATEGORY_RED, GET_SUBCATEGORY, GET_SUBCATEGORY_RED, UPDATE_SUBCATEGORY, UPDATE_SUBCATEGORY_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "subcategory", action.payload)
        yield put({ type: CREATE_SUBCATEGORY_RED, payload: response })
    } catch (error) { console.error("Subcategory create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "subcategory")
        yield put({ type: GET_SUBCATEGORY_RED, payload: response })
    } catch (error) { console.error("Subcategory fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "subcategory", action.payload)
        yield put({ type: UPDATE_SUBCATEGORY_RED, payload: action.payload })
    } catch (error) { console.error("Subcategory update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "subcategory", action.payload)
        yield put({ type: DELETE_SUBCATEGORY_RED, payload: action.payload })
    } catch (error) { console.error("Subcategory delete failed:", error) }
}

export default function* subcategorySaga() {
    yield takeEvery(CREATE_SUBCATEGORY, createSaga)
    yield takeEvery(GET_SUBCATEGORY, getSaga)
    yield takeEvery(UPDATE_SUBCATEGORY, updateSaga)
    yield takeEvery(DELETE_SUBCATEGORY, deleteSaga)
}
