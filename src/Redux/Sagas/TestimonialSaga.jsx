import { put, takeEvery, call } from "redux-saga/effects"
import { CREATE_TESTIMONIAL, CREATE_TESTIMONIAL_RED, DELETE_TESTIMONIAL, DELETE_TESTIMONIAL_RED, GET_TESTIMONIAL, GET_TESTIMONIAL_RED, UPDATE_TESTIMONIAL, UPDATE_TESTIMONIAL_RED } from "../Constant"
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Services"

function* createSaga(action) {
    try {
        let response = yield call(createRecord, "testimonial", action.payload)
        yield put({ type: CREATE_TESTIMONIAL_RED, payload: response })
    } catch (error) { console.error("Testimonial create failed:", error) }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "testimonial")
        yield put({ type: GET_TESTIMONIAL_RED, payload: response })
    } catch (error) { console.error("Testimonial fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "testimonial", action.payload)
        yield put({ type: UPDATE_TESTIMONIAL_RED, payload: action.payload })
    } catch (error) { console.error("Testimonial update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "testimonial", action.payload)
        yield put({ type: DELETE_TESTIMONIAL_RED, payload: action.payload })
    } catch (error) { console.error("Testimonial delete failed:", error) }
}

export default function* testimonialSaga() {
    yield takeEvery(CREATE_TESTIMONIAL, createSaga)
    yield takeEvery(GET_TESTIMONIAL, getSaga)
    yield takeEvery(UPDATE_TESTIMONIAL, updateSaga)
    yield takeEvery(DELETE_TESTIMONIAL, deleteSaga)
}
