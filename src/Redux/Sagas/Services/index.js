function getAuthHeaders(extra = {}) {
    const token = localStorage.getItem("token")
    return {
        "content-type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...extra
    }
}

export async function loginRecord(credentials) {
    const response = await fetch(`${process.env.REACT_APP_SERVER}/users/login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(credentials)
    })
    if (!response.ok) throw new Error("Invalid credentials")
    return await response.json()
}

//use this function if our form has only text data
export async function createRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload)
    })
    return await response.json()
}

// use this function if our form has file fields
export async function createMultipartRecord(collections, payload) {
    const token = localStorage.getItem("token")
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: payload
    })
    return await response.json()
}

export async function getRecord(collections) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}`, {
        method: "GET",
        headers: getAuthHeaders()
    })
    return await response.json()
}

// use this function if our form has only text data 
export async function updateRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}/${payload.id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(payload)
    })
    return await response.json()
}

// use this function if our form has file fields
export async function MultipleUpdateRecord(collections, payload) {
    const token = localStorage.getItem("token")
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}/${payload.get("id")}`, {
        method: "PUT",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: payload
    })
    return await response.json()
}

export async function deleteRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}/${payload.id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    })
    return await response.json()
}