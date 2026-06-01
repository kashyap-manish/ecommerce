import { DELETE_USER_RED, GET_USER_RED, LOGIN_USER_FAIL, LOGIN_USER_RED, UPDATE_USER_RED } from "../Constant"

export default function UserReducer(state = { list: [], loggedInUser: null, loginError: null }, action) {
    switch (action.type) {
        case LOGIN_USER_RED:
            return { ...state, loggedInUser: action.payload, loginError: null }

        case LOGIN_USER_FAIL:
            return { ...state, loginError: action.payload }

        case GET_USER_RED:
            return { ...state, list: action.payload }

        case UPDATE_USER_RED:
            return { ...state, list: state.list.map((x) => x.id === action.payload.id ? { ...x, ...action.payload } : x) }

        case DELETE_USER_RED:
            return { ...state, list: state.list.filter((x) => x.id !== action.payload.id) }

        default:
            return state
    }
}
