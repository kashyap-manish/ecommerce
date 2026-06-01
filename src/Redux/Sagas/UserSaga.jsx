import { put, takeEvery, call } from "redux-saga/effects"
import { DELETE_USER, DELETE_USER_RED, GET_USER, GET_USER_RED, LOGIN_USER, LOGIN_USER_FAIL, LOGIN_USER_RED, UPDATE_USER, UPDATE_USER_RED } from "../Constant"
import { deleteRecord, getRecord, loginRecord, updateRecord } from "./Services"

function* loginSaga(action) {
    try {
        const data = yield call(loginRecord, action.payload)
        // data expected: { token, user: { id, name, email, role, ... } }
        const { token, user } = data
        localStorage.setItem("token", token)
        localStorage.setItem("userid", user.id)
        localStorage.setItem("username", user.name)
        localStorage.setItem("useremail", user.email)
        localStorage.setItem("userrole", user.role || "user")
        yield put({ type: LOGIN_USER_RED, payload: user })
    } catch (error) {
        yield put({ type: LOGIN_USER_FAIL, payload: error.message })
    }
}

function* getSaga() {
    try {
        let response = yield call(getRecord, "users")
        yield put({ type: GET_USER_RED, payload: response })
    } catch (error) { console.error("User fetch failed:", error) }
}

function* updateSaga(action) {
    try {
        yield call(updateRecord, "users", action.payload)
        yield put({ type: UPDATE_USER_RED, payload: action.payload })
    } catch (error) { console.error("User update failed:", error) }
}

function* deleteSaga(action) {
    try {
        yield call(deleteRecord, "users", action.payload)
        yield put({ type: DELETE_USER_RED, payload: action.payload })
    } catch (error) { console.error("User delete failed:", error) }
}

export default function* userSaga() {
    yield takeEvery(LOGIN_USER, loginSaga)
    yield takeEvery(GET_USER, getSaga)
    yield takeEvery(UPDATE_USER, updateSaga)
    yield takeEvery(DELETE_USER, deleteSaga)
}
