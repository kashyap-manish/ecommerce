import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_NEWSLETTER, CREATE_NEWSLETTER_RED, DELETE_NEWSLETTER, DELETE_NEWSLETTER_RED, GET_NEWSLETTER, GET_NEWSLETTER_RED, UPDATE_NEWSLETTER, UPDATE_NEWSLETTER_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "newsletter", action.payload)
        yield put({ type: CREATE_NEWSLETTER_RED, payload: response })
    } catch (error) { console.error("Newsletter create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "newsletter")
        yield put({ type: GET_NEWSLETTER_RED, payload: response })
    } catch (error) { console.error("Newsletter fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "newsletter", action.payload)
        yield put({ type: UPDATE_NEWSLETTER_RED, payload: action.payload })
    } catch (error) { console.error("Newsletter update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "newsletter", action.payload)
        yield put({ type: DELETE_NEWSLETTER_RED, payload: action.payload })
    } catch (error) { console.error("Newsletter delete failed:", error) }
}

export default function* newsletterSaga() {
    yield takeEvery(CREATE_NEWSLETTER, createSaga)
    yield takeEvery(GET_NEWSLETTER, getSaga)
    yield takeEvery(UPDATE_NEWSLETTER, updateSaga)
    yield takeEvery(DELETE_NEWSLETTER, deleteSaga)
}
