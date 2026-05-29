import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_MAINCATEGORY, CREATE_MAINCATEGORY_RED, DELETE_MAINCATEGORY, DELETE_MAINCATEGORY_RED, GET_MAINCATEGORY, GET_MAINCATEGORY_RED, UPDATE_MAINCATEGORY, UPDATE_MAINCATEGORY_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "maincategory", action.payload)
        yield put({ type: CREATE_MAINCATEGORY_RED, payload: response })
    } catch (error) { console.error("Maincategory create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "maincategory")
        yield put({ type: GET_MAINCATEGORY_RED, payload: response })
    } catch (error) { console.error("Maincategory fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "maincategory", action.payload)
        yield put({ type: UPDATE_MAINCATEGORY_RED, payload: action.payload })
    } catch (error) { console.error("Maincategory update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "maincategory", action.payload)
        yield put({ type: DELETE_MAINCATEGORY_RED, payload: action.payload })
    } catch (error) { console.error("Maincategory delete failed:", error) }
}

export default function* maincategorySaga() {
    yield takeEvery(CREATE_MAINCATEGORY, createSaga)
    yield takeEvery(GET_MAINCATEGORY, getSaga)
    yield takeEvery(UPDATE_MAINCATEGORY, updateSaga)
    yield takeEvery(DELETE_MAINCATEGORY, deleteSaga)
}
