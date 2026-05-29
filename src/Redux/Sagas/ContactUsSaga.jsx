import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_CONTACT_US, CREATE_CONTACT_US_RED, DELETE_CONTACT_US, DELETE_CONTACT_US_RED, GET_CONTACT_US, GET_CONTACT_US_RED, UPDATE_CONTACT_US, UPDATE_CONTACT_US_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "contactus", action.payload)
        yield put({ type: CREATE_CONTACT_US_RED, payload: response })
    } catch (error) { console.error("ContactUs create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "contactus")
        yield put({ type: GET_CONTACT_US_RED, payload: response })
    } catch (error) { console.error("ContactUs fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "contactus", action.payload)
        yield put({ type: UPDATE_CONTACT_US_RED, payload: action.payload })
    } catch (error) { console.error("ContactUs update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "contactus", action.payload)
        yield put({ type: DELETE_CONTACT_US_RED, payload: action.payload })
    } catch (error) { console.error("ContactUs delete failed:", error) }
}

export default function* contactusSaga() {
    yield takeEvery(CREATE_CONTACT_US, createSaga)
    yield takeEvery(GET_CONTACT_US, getSaga)
    yield takeEvery(UPDATE_CONTACT_US, updateSaga)
    yield takeEvery(DELETE_CONTACT_US, deleteSaga)
}
