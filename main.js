let contacts = [
    { id: 1, name: "Dr. Orlando", surname: "Friesen-Fritsch" },
    { id: 2, name: "Luke", surname: "Rutherford" },
    { id: 3, name: "Delbert", surname: "Smitham-Heller" },
    { id: 4, name: "Nancy", surname: "Bartell" },
    { id: 5, name: "Alexis", surname: "Crona" },
    { id: 6, name: "Johanna", surname: "Deckow" }
];

let editingId = null

const nameInp = document.getElementById('nameInp')
const surnInp = document.getElementById('surnameInp')
const addBtn = document.getElementById('addBtn')
const listDiv = document.getElementById('contactList')


function render() {
    listDiv.innerHTML = ''
    contacts.forEach(c => {
        const item = document.createElement('div')
        item.className = 'contact-item'
        item.innerHTML = `
            <div class="info">
                <h3>${c.name}</h3>
                <p>${c.surname}</p>
            </div>
            <div class="action-btns">
                <button class="btn-edit" onclick="startEdit(${c.id})">Edit</button>
                <button class="btn-delete" onclick="deleteContact(${c.id})">Delete</button>
            </div>
        `
        listDiv.appendChild(item)
    })
}


window.startEdit = (id) => {
    const contact = contacts.find(c => c.id === id)
    nameInp.value = contact.name
    surnInp.value = contact.surname
    editingId = id;
    addBtn.innerText = "Update"
    nameInp.focus()
}


addBtn.onclick = () => {
    const n = nameInp.value.trim()
    const s = surnInp.value.trim()

    if (!n || !s) return;

    if (editingId) {
       
        contacts = contacts.map(c => 
            c.id === editingId ? { ...c, name: n, surname: s } : c
        );
        editingId = null;
        addBtn.innerText = "Add";
    } else {
        // ADD: Yangi kontakt qo'shish
        contacts.unshift({ id: Date.now(), name: n, surname: s })
    }

  
    nameInp.value = ''
    surnInp.value = ''
    render()
};

// DELETE: Kontaktni o'chirish
window.deleteContact = (id) => {
    contacts = contacts.filter(c => c.id !== id)
    render()
};

render()