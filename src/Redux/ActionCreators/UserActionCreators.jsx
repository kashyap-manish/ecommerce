import { DELETE_USER, GET_USER, LOGIN_USER, UPDATE_USER } from "../Constant"

export function loginUser(credentials) {
    return { type: LOGIN_USER, payload: credentials }
}

export function getUser() {
    return { type: GET_USER }
}

export function updateUser(data) {
    return { type: UPDATE_USER, payload: data }
}

export function deleteUser(data) {
    return { type: DELETE_USER, payload: data }
}
