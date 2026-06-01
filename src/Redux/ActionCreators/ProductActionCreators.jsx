import { CREATE_PRODUCT, DELETE_PRODUCT, GET_FAKESTORE_PRODUCTS, GET_PRODUCT, UPDATE_PRODUCT } from "../Constant"

export function createProduct(data) {
    return {
        type: CREATE_PRODUCT,
        payload: data
    }
}

export function getProduct() {
    return {
        type: GET_PRODUCT
    }
}

export function getFakestoreProducts() {
    return {
        type: GET_FAKESTORE_PRODUCTS
    }
}

export function updateProduct(data) {
    return {
        type: UPDATE_PRODUCT,
        payload: data
    }
}

export function deleteProduct(data) {
    return {
        type: DELETE_PRODUCT,
        payload: data
    }
}