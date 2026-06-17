const productos = [
    { id: 1, nombre: "Manzanas", precio: 2.50, categoria: "Frutas" },
    { id: 2, nombre: "Leche", precio: 3.20, categoria: "Lácteos" },
    { id: 3, nombre: "Pan", precio: 1.80, categoria: "Panadería" },
    { id: 4, nombre: "Queso", precio: 5.00, categoria: "Lácteos" },
    { id: 5, nombre: "Tomates", precio: 2.00, categoria: "Verduras" },
    { id: 6, nombre: "Huevos", precio: 4.50, categoria: "Lácteos" },
    { id: 7, nombre: "Arroz", precio: 3.00, categoria: "Granos" },
    { id: 8, nombre: "Aceite", precio: 6.00, categoria: "Aceites" }
    ];

    let carrito = [];

    const productosLista = document.querySelector("#productosLista");
    const btnLimpiar = document.querySelector("#limpiarCarrito");

    function mostrarProductos(){
        let html = "";
        for(let i=0; i<productos.length;i++){
            html += `
                <div class = "producto-card">
                    <h3>${productos[i].nombre}</h3>
                    <h5>${productos[i].precio}</h5>
                    <button onClick = "agregarAlCarrito(${productos[i].id})" >Agregar</button>
                </div>
            `;
        }
        productosLista.innerHTML = html;
    }

    function agregarAlCarrito(idProducto){

        if(productos.find(producto => producto.id === idProducto)== undefined) return
        
        if(carrito.find(producto => producto.id === idProducto) != undefined){
            for(let i=0; i<carrito.length;i++){
                if(carrito[i].id == idProducto){
                    carrito[i].cantidad++;
                }
            }
        }else{

            for(let i=0;i<productos.length;i++){
                if(productos[i].id == idProducto){
                    const producto = {
                        id:productos[i].id,
                        nombre:productos[i].nombre,
                        precio:productos[i].precio,
                        cantidad:1
                    }
                    carrito.push(producto);

                }
            }
        }
        actualizarCarrito();
    }
    
    function actualizarCarrito(){
        const totalCantidad = document.querySelector("#totalCantidad");
        const totalPrecio = document.querySelector("#totalPrecio");
        const carritoLista = document.querySelector("#carritoLista");



        if(carrito.length === 0){
            totalCantidad.innerHTML = "0";
            totalPrecio.innerHTML = "0";
            carritoLista.innerHTML = `<h4>El carrito está Vacío</h4>`;
            return;    
        }

        let html = "";
        for(let i=0;i<carrito.length;i++){
            html += `
                <div class="carrito-item">
                    <h2>${carrito[i].nombre}</h2>
                    <h5>${carrito[i].precio}</h5>
                    <h5>${carrito[i].cantidad}</h5>
                    <button onClick = "eliminarDelCarrito(${carrito[i].id})" >Eliminar</button>
                </div>
            `;
        }
        carritoLista.innerHTML = html;
        calcularTotales();

    }
    function calcularTotales(){
        const totalCantidad = document.querySelector("#totalCantidad");
        const totalPrecio = document.querySelector("#totalPrecio");

        let totalPagar = carrito.reduce((suma,producto) =>{ 
            return suma+producto.precio*producto.cantidad; 
        },0);
        let totalProductos = carrito.reduce((suma,producto) =>{
            return suma + producto.cantidad;
        },0);

        totalCantidad.innerHTML = totalProductos;
        totalPrecio.innerHTML = totalPagar;


    }
    function eliminarDelCarrito(idProducto){
        carrito = carrito.filter(producto => producto.id != idProducto);
        actualizarCarrito();
    }
    function limpiarCarrito(){
        carrito = [];
        actualizarCarrito();
    }

    document.addEventListener("DOMContentLoaded",()=>{
        mostrarProductos();
        actualizarCarrito();
    })

    btnLimpiar.addEventListener("click",()=>{
        limpiarCarrito();
    })
  
