document.querySelectorAll(".producto").forEach(producto =>
{
    const precioInput = producto.querySelector(".input-precio");
    const contenidoInput = producto.querySelector(".input-contenido");
    const resultado = producto.querySelector(".resultado");
    
    // Función principal de cálculo
    function recalcular() 
    {
        const precio = parseFloat(precioInput.value);
        const contenido = parseFloat(contenidoInput.value);
        const valorSpan = resultado.querySelector('.valor');
        
        if (!precio || !contenido) 
        {
            valorSpan.textContent = "$ 0.00";
            resaltarMejorProducto();
            return;
        }
        
        const costoUnitario = precio / contenido;
        valorSpan.textContent = `$ ${costoUnitario.toFixed(2)}`;
        resaltarMejorProducto();
    }
        
    // Escuchar cambios en los inputs
    precioInput.addEventListener("input", recalcular);
    contenidoInput.addEventListener("input", recalcular);
});
    
//Nuevo codigo para pintar de amarillo segun CHATGPT
function resaltarMejorProducto()
{
    const productos = document.querySelectorAll(".producto");
    let productosValidos = [];
    
    // Limpiar resaltados previos
    productos.forEach(p => p.classList.remove("mejor"));
    
    productos.forEach(producto =>
    {
        const resultado = producto.querySelector(".resultado");
        if (!resultado) return;
    
        const texto = resultado.textContent.replace(/[^0-9.]/g, "");
        const valor = parseFloat(texto);
    
        if (isNaN(valor) || valor <= 0) return;
    
        productosValidos.push({ producto, valor });
    });
    
    // Necesitamos al menos 2 productos válidos
    if (productosValidos.length < 2) return;
    
    // Encontrar el menor costo
    const menorCosto = Math.min(...productosValidos.map(p => p.valor));
    
    // Pintar TODOS los que tengan ese mismo costo (incluye empate)
    productosValidos.forEach(item =>
    {
        if (item.valor === menorCosto)
        {
            item.producto.classList.add("mejor");
        }
    });
}
    
// ESCUCHADOR DE EVENTOS: LIMPIAR INPUTS DEL PRODUCTO CORRESPONDIENTE
document.addEventListener('click', function (e) 
{
    
    if (!e.target.classList.contains('boton-limpiar')) return;
    
    const producto = e.target.closest('.producto');
    if (!producto) return;
    
    // Limpiar inputs
    const inputs = producto.querySelectorAll('input');
    inputs.forEach(input => input.value = '');
    
    // Resetear resultado
    const resultado = producto.querySelector('.resultado');

    if (resultado) 
    {
        const valorSpan = resultado.querySelector('.valor');
        if (valorSpan) 
        {
            valorSpan.textContent = '$ 0.00';
        }
    }
        
    //Reset de comparación
    resaltarMejorProducto();
});