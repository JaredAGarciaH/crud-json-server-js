const API_URL = 'http://localhost:3000/productos';

const formulario = document.getElementById('producto-form');
const productoId = document.getElementById('producto-id');
const nombre = document.getElementById('nombre');
const categoria = document.getElementById('categoria');
const precio = document.getElementById('precio');
const stock = document.getElementById('stock');
const productosBody = document.getElementById('productos-body');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const mensaje = document.getElementById('mensaje');

document.addEventListener('DOMContentLoaded', cargarProductos);
formulario.addEventListener('submit', guardarProducto);
btnCancelar.addEventListener('click', limpiarFormulario);

async function cargarProductos() {
  try {
    productosBody.innerHTML = '<tr><td colspan="6">Cargando productos...</td></tr>';

    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
      throw new Error('No se pudieron cargar los productos.');
    }

    const productos = await respuesta.json();
    mostrarProductos(productos);
  } catch (error) {
    productosBody.innerHTML = '<tr><td colspan="6">Error al cargar productos. Verifica que json-server este ejecutandose.</td></tr>';
    mostrarMensaje(error.message, 'error');
  }
}

function mostrarProductos(productos) {
  productosBody.innerHTML = '';

  if (productos.length === 0) {
    productosBody.innerHTML = '<tr><td colspan="6">No hay productos registrados.</td></tr>';
    return;
  }

  productos.forEach((producto) => {
    const fila = document.createElement('tr');

    fila.innerHTML = `
      <td>${producto.id}</td>
      <td>${producto.nombre}</td>
      <td>${producto.categoria}</td>
      <td>$${Number(producto.precio).toFixed(2)}</td>
      <td>${producto.stock}</td>
      <td>
        <div class="acciones-tabla">
          <button class="editar" data-id="${producto.id}">Editar</button>
          <button class="eliminar" data-id="${producto.id}">Eliminar</button>
        </div>
      </td>
    `;

    fila.querySelector('.editar').addEventListener('click', () => cargarProductoEnFormulario(producto));
    fila.querySelector('.eliminar').addEventListener('click', () => eliminarProducto(producto.id));

    productosBody.appendChild(fila);
  });
}

async function guardarProducto(evento) {
  evento.preventDefault();

  const producto = {
    nombre: nombre.value.trim(),
    categoria: categoria.value.trim(),
    precio: Number(precio.value),
    stock: Number(stock.value)
  };

  if (!producto.nombre || !producto.categoria || producto.precio < 0 || producto.stock < 0) {
    mostrarMensaje('Completa todos los campos correctamente.', 'error');
    return;
  }

  const id = productoId.value;
  const estaEditando = Boolean(id);
  const url = estaEditando ? `${API_URL}/${id}` : API_URL;
  const metodo = estaEditando ? 'PUT' : 'POST';

  try {
    const respuesta = await fetch(url, {
      method: metodo,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(producto)
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo guardar el producto.');
    }

    mostrarMensaje(estaEditando ? 'Producto actualizado correctamente.' : 'Producto agregado correctamente.', 'exito');
    limpiarFormulario();
    await cargarProductos();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

function cargarProductoEnFormulario(producto) {
  productoId.value = producto.id;
  nombre.value = producto.nombre;
  categoria.value = producto.categoria;
  precio.value = producto.precio;
  stock.value = producto.stock;

  btnGuardar.textContent = 'Actualizar producto';
  btnCancelar.classList.remove('oculto');
  mostrarMensaje('Editando producto seleccionado.', 'exito');
  nombre.focus();
}

async function eliminarProducto(id) {
  const confirmar = confirm('¿Estas seguro de eliminar este producto?');

  if (!confirmar) {
    return;
  }

  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!respuesta.ok) {
      throw new Error('No se pudo eliminar el producto.');
    }

    mostrarMensaje('Producto eliminado correctamente.', 'exito');
    limpiarFormulario();
    await cargarProductos();
  } catch (error) {
    mostrarMensaje(error.message, 'error');
  }
}

function limpiarFormulario() {
  formulario.reset();
  productoId.value = '';
  btnGuardar.textContent = 'Agregar producto';
  btnCancelar.classList.add('oculto');
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;

  setTimeout(() => {
    mensaje.textContent = '';
    mensaje.className = 'mensaje';
  }, 3500);
}
