//use this function if our form has only text data
export async function createRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}`, {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    return await response.json()
}

// use this function if our form has file fields
export async function createMultipartRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}`, {
        method: "POST",
        headers: {
        },
        body: payload
    })
    return await response.json()
}

export async function getRecord(collections) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}`, {
        method: "GET",
        headers: {
            "content-type": "application/json"
        }
    })
    return await response.json()
}

// use this function if our form has only text data 
export async function updateRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}/${payload.id}`, {
        method: "PUT",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    return await response.json()
}

// use this function if our form has file fields
export async function MultipleUpdateRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}/${payload.get("id")}`, {
        method: "PUT",
        headers: {
        },
        body: payload
    })
    return await response.json()
}

export async function deleteRecord(collections, payload) {
    let response = await fetch(`${process.env.REACT_APP_SERVER}/${collections}/${payload.id}`, {
        method: "DELETE",
        headers: {
            "content-type": "application/json"
        }
    })
    return await response.json()
}