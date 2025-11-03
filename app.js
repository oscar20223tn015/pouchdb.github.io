const db = new PouchDB('personas');
const form = document.getElementById('personForm');
const tableContainer = document.getElementById('tableContainer');
const counter = document.getElementById('counter');

// Guardar persona
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const persona = {
        _id: new Date().toISOString(),
        name: document.getElementById('name').value,
        age: document.getElementById('age').value,
        email: document.getElementById('email').value
    };

    try {
        await db.put(persona);
        form.reset();
        loadPersonas();
    } catch (error) {
        console.error('Error:', error);
        alert('Error al guardar');
    }
});

// Cargar y mostrar personas
async function loadPersonas() {
    try {
        const result = await db.allDocs({include_docs: true});
        const personas = result.rows.map(row => row.doc);
        
        // Actualizar contador
        counter.textContent = personas.length;
        
        if (personas.length === 0) {
            tableContainer.innerHTML = '<div class="empty-message">No hay registros aún</div>';
            return;
        }

        let html = '';
        personas.forEach(persona => {
            html += `
                <div class="person-card">
                    <div class="person-info">
                        <div class="person-name">${persona.name}</div>
                        <div class="person-detail">
                             <span>${persona.age} años</span>
                        </div>
                        <div class="person-detail">
                             <span>${persona.email}</span>
                        </div>
                    </div>
                    <button class="btn-delete" onclick="deletePersona('${persona._id}', '${persona._rev}')">
                        Eliminar
                    </button>
                </div>
            `;
        });

        tableContainer.innerHTML = html;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Eliminar persona
async function deletePersona(id, rev) {
    if (confirm('¿Eliminar este registro?')) {
        try {
            await db.remove(id, rev);
            loadPersonas();
        } catch (error) {
            console.error('Error:', error);
            alert('Error al eliminar');
        }
    }
}

// Cargar al inicio
loadPersonas();