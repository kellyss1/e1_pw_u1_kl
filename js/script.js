function agregarRow() {
    const nombre = document.getElementById('id_nombre').value.trim();
    const apellido = document.getElementById('id_apellido').value.trim();

    if (!nombre && !apellido) return;

    const tbody = document.querySelector('.container_form table tbody');
    if (!tbody) return;
    const tr = document.createElement('tr');
    const tdNombre = document.createElement('td');
    const tdApellido = document.createElement('td');
    tdNombre.textContent = nombre;
    tdApellido.textContent = apellido;
    tr.appendChild(tdNombre);
    tr.appendChild(tdApellido);
    tbody.appendChild(tr);


    document.getElementById('formulario').reset();
    document.getElementById('id_nombre').focus();
}