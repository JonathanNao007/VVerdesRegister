// Configuración inicial
const sucursales = ['Bellas Artes', 'Calacoaya', 'Atizapan Centro'];
const dias = ['Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes', 'Sabado', 'Domingo']

// Productos por defecto
let productos = [
    { nombre: 'Curado', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Curado Esp', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Natural', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Cerveza', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Comida', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Bebidas S/A', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Agua Nat', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
    { nombre: 'Destilados', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 }
];

// Datos del encabezado
let currentData = {
    sucursal: 'Bellas Artes',
    dia: 'Lunes',
    fecha: `${new Date().toLocaleDateString()}`,
    encargado: ''
};

// Cargar datos guardados
function loadFromLocalStorage() {
    const saved = localStorage.getItem('inventarioData');
    if (saved) {
        const data = JSON.parse(saved);
        productos = data.productos;
        currentData = data.currentData;
    }
    renderTable();
    renderHeader();
}

// Guardar datos en LocalStorage
function saveToLocalStorage() {
    const data = {
        productos: productos,
        currentData: currentData
    };
    localStorage.setItem('inventarioData', JSON.stringify(data));
}

// Renderizar encabezado
function renderHeader() {
    document.getElementById('sucursal').value = currentData.sucursal;
    document.getElementById('dia').value = currentData.dia;
    document.getElementById('fecha').value = currentData.fecha;
    document.getElementById('encargado').value = currentData.encargado;
}

// Actualizar encabezado desde inputs
function updateHeader() {
    currentData.sucursal = document.getElementById('sucursal').value;
    currentData.dia = document.getElementById('dia').value;
    currentData.fecha = document.getElementById('fecha').value;
    currentData.encargado = document.getElementById('encargado').value;
    saveToLocalStorage();
}

// Renderizar tabla de productos
function renderTable() {
    const tbody = document.getElementById('productosTableBody');
    tbody.innerHTML = '';
    let totalVentas = 0;

    productos.forEach((producto, index) => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td><input type="text" value="${producto.nombre}" onchange="updateProducto(${index}, 'nombre', this.value)"></td>
            <td><input type="number" step="any" value="${producto.inicial}" onchange="updateProducto(${index}, 'inicial', parseFloat(this.value))"></td>
            <td><input type="number" step="any" value="${producto.ingresos}" onchange="updateProducto(${index}, 'ingresos', parseFloat(this.value))"></td>
            <td><input type="number" step="any" value="${producto.fin}" onchange="updateProducto(${index}, 'fin', parseFloat(this.value))"></td>
            <td><input type="number" step="any" value="${producto.vendido}" onchange="updateProducto(${index}, 'vendido', parseFloat(this.value))"></td>
            <td><input type="number" step="any" value="${producto.total}" onchange="updateProducto(${index}, 'total', parseFloat(this.value))"></td>
            <td class="delete-row" onclick="deleteProducto(${index})">🗑️</td>
        `;
        totalVentas += producto.total;
    });

    // Fila de total
    const totalRow = tbody.insertRow();
    totalRow.className = 'total-row';
    totalRow.innerHTML = `
        <td colspan="5"><strong>TOTAL VENTA</strong></td>
        <td><strong>$${totalVentas.toFixed(2)}</strong></td>
        <td></td>
    `;
}

// Actualizar un producto
function updateProducto(index, campo, valor) {
    productos[index][campo] = valor;
    saveToLocalStorage();
    renderTable();
}

// Agregar nuevo producto
function addProducto() {
    productos.push({
        nombre: 'Nuevo Producto',
        inicial: 0,
        ingresos: 0,
        fin: 0,
        vendido: 0,
        total: 0
    });
    saveToLocalStorage();
    renderTable();
}

// Eliminar producto
function deleteProducto(index) {
    if (confirm('¿Eliminar este producto?')) {
        productos.splice(index, 1);
        saveToLocalStorage();
        renderTable();
    }
}

// Limpiar todos los datos
function clearAllData() {
    if (confirm('¿Eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('inventarioData');
        productos = [
            { nombre: 'Curado', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Curado Esp', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Natural', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Cerveza', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Comida', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Bebidas S/A', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Agua Nat', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 },
            { nombre: 'Destilados', inicial: 0, ingresos: 0, fin: 0, vendido: 0, total: 0 }
        ];
        currentData = {
            sucursal: 'Bellas Artes',
            dia: 'Lunes',
            fecha: `${new Date().toLocaleDateString()}`,
            encargado: ''
        };
        saveToLocalStorage();
        renderTable();
        renderHeader();
        alert('Datos limpiados correctamente');
    }
}

// Generar Excel
function generateExcel() {
    updateHeader();

    const wsData = [
        ['', 'MARTES', currentData.fecha, '', '', ''],
        ['', 'INICIO', 'INGRESO', 'FIN', 'VENTA', '$'],
        ...productos.map(p => [p.nombre, p.inicial, p.ingresos, p.fin, p.vendido, p.total]),
        ['', '', '', '', 'TOTAL', `$${productos.reduce((sum, p) => sum + p.total, 0).toFixed(2)}`],
        ['GASTOS', '', '', '', '', ''],
        ['', '', '', '', '', `$${(productos.reduce((sum, p) => sum + p.total, 0) * 0.15).toFixed(2)}`],
        ['', '', '', '', '', `$${(productos.reduce((sum, p) => sum + p.total, 0) * 0.85).toFixed(2)}`],
        ['DESCUENTOS, CORTESIAS', '', '', '', '', '0'],
        ['', '', '', '', '', `$${(productos.reduce((sum, p) => sum + p.total, 0) * 0.85).toFixed(2)}`],
        ['MONTO REPORTADO', '', '', '', '', `$${(productos.reduce((sum, p) => sum + p.total, 0) * 0.3).toFixed(2)}`],
        ['FALTANTE', '', '', '', '', `-$${(productos.reduce((sum, p) => sum + p.total, 0) * 0.55).toFixed(2)}`]
    ];
    const dateName = new Date().toISOString().split('T')[0];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Reporte_${dateName}`);
    XLSX.writeFile(wb, `Reporte_${dateName}.xlsx`);
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // Cargar sucursales en select
    const select = document.getElementById('sucursal');
    sucursales.forEach(s => {
        const option = document.createElement('option');
        option.value = s;
        option.textContent = s;
        select.appendChild(option);
    });
    //cargar dias en el select de dias
    const selectDias = document.getElementById('dia');
    dias.forEach(s => {
        const option = document.createElement('option');
        option.value = s;
        option.textContent = s;
        selectDias.appendChild(option);
    });

    loadFromLocalStorage();

    // Eventos
    document.getElementById('btnAddProducto').addEventListener('click', addProducto);
    document.getElementById('btnClear').addEventListener('click', clearAllData);
    document.getElementById('btnGenerateExcel').addEventListener('click', generateExcel);
    document.querySelectorAll('#sucursal, #dia, #fecha, #encargado').forEach(input => {
        input.addEventListener('change', updateHeader);
    });
});