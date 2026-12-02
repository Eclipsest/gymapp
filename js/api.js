import { API_URL } from "./config.js";

// Obtener todos los miembros
export async function getMembers() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Error al obtener los miembros");
    }

    return await response.json();
}

// Crear un miembro
export async function createMember(member) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(member)
    });

    if (!response.ok) {
        throw new Error("Error al crear el miembro");
    }

    return await response.json();
}


// Eliminar un miembro
export async function deleteMember(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Error al eliminar el miembro");
    }

    return true;
}