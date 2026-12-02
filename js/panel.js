import { createMember, deleteMember, getMembers } from "./api.js";

const membersList = document.querySelector(".members-list");
const membersCount = document.querySelector("#members-count");
const memberForm = document.querySelector(".form-stack");

function showMessage(message, title = "") {
    membersList.replaceChildren();

    const state = document.createElement("div");
    state.className = "empty-state";

    if (title) {
        const heading = document.createElement("h3");
        heading.textContent = title;
        state.append(heading);
    }

    const description = document.createElement("p");
    description.textContent = message;
    state.append(description);
    membersList.append(state);
}

function renderMembers(members) {
    membersCount.textContent = `${members.length} ${members.length === 1 ? "socio" : "socios"}`;

    if (members.length === 0) {
        showMessage("No hay socios registrados");
        return;
    }

    membersList.replaceChildren();

    members.forEach((member) => {
        const entry = document.createElement("article");
        entry.className = "member-entry";

        const details = document.createElement("div");
        const name = document.createElement("strong");
        name.textContent = member.name;
        details.append(name);

        const contact = document.createElement("p");
        contact.textContent = [member.email, member.phone, member.membership]
            .filter(Boolean)
            .join(" · ");
        details.append(contact);

        const removeButton = document.createElement("button");
        removeButton.className = "button button-quiet";
        removeButton.type = "button";
        removeButton.textContent = "Eliminar";
        removeButton.dataset.memberId = member.id;

        entry.append(details, removeButton);
        membersList.append(entry);
    });
}

async function loadMembers() {
    try {
        const members = await getMembers();
        renderMembers(members);
    } catch {
        membersCount.textContent = "";
        showMessage("No se pudieron cargar los socios. Inténtalo de nuevo.", "Error al cargar socios");
    }
}

memberForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = memberForm.querySelector("[type=submit]");
    const formData = new FormData(memberForm);
    const member = Object.fromEntries(formData.entries());

    submitButton.disabled = true;
    try {
        await createMember(member);
        memberForm.reset();
        await loadMembers();
    } catch {
        showMessage("No se pudo inscribir al socio. Inténtalo de nuevo.", "Error al inscribir socio");
    } finally {
        submitButton.disabled = false;
    }
});

membersList.addEventListener("click", async (event) => {
    const removeButton = event.target.closest("[data-member-id]");
    if (!removeButton) return;

    removeButton.disabled = true;
    try {
        await deleteMember(removeButton.dataset.memberId);
        await loadMembers();
    } catch {
        showMessage("No se pudo eliminar al socio. Inténtalo de nuevo.", "Error al eliminar socio");
    }
});

loadMembers();