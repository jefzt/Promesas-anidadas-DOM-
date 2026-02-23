const users = [
  { id: 1, name: "Juan Pérez", email: "juan.perez@example.com", city: "Bogotá" },
  { id: 2, name: "María Gómez", email: "maria.gomez@example.com", city: "Medellín" },
  { id: 3, name: "Carlos Rodríguez", email: "carlos.rodriguez@example.com", city: "Cali" },
  { id: 4, name: "Viviana Mendez", email: "viviana.mendez@example.com", city: "Armenia" },
];

const products = [
  { userId: 2, name: "Laptop", price: 3500, status: "Enviado" },
  { userId: 2, name: "Mouse Gamer", price: 150, status: "Entregado" },
  { userId: 4, name: "Conjunto deportivo", price: 40, status: "Enviado" },
  { userId: 4, name: "Morral Jansport", price: 150, status: "Entregado" },
];

const orders = [
  { userId: 2, product: "Mouse Gamer", price: 150, status: "Entregado" },
   { userId: 4, product: "Conjunto deportivo", price: 80, status: "Entregado" },
];

const btn = document.getElementById("btnBuscar");

function buscarUsuario(id) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            let encontrado = null;

            for (let i = 0; i < users.length; i++) {
                if (users[i].id === id) {
                    encontrado = users[i];
                }
            }

            if (encontrado) {
                resolve(encontrado);
            } else {
                reject("Usuario no encontrado");
            }
        }, 2000);
    });
}

function buscarProductos(userId) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            let lista = [];

            for (let i = 0; i < products.length; i++) {
                if (products[i].userId === userId) {
                    lista.push(products[i]);
                }
            }

            resolve(lista);
        }, 2000);
    });
}

function buscarUltimaCompra(userId) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            let compra = null;

            for (let i = 0; i < orders.length; i++) {
                if (orders[i].userId === userId) {
                    compra = orders[i];
                }
            }

            if (compra) {
                resolve(compra);
            } else {
                reject("No tiene compras registradas");
            }
        }, 2000);
    });
}

btn.addEventListener("click", function () {

    const id = Number(document.getElementById("userId").value);
    const resultado = document.getElementById("resultado");

    resultado.textContent = "Buscando usuario...";

    buscarUsuario(id)
        .then(function (user) {

            resultado.textContent = "";

            const datos = document.createElement("div");
            datos.classList.add("seccion");

            const h3 = document.createElement("h3");
            h3.textContent = "Datos del Usuario";

            const p1 = document.createElement("p");
            p1.textContent = "Nombre: " + user.name;

            const p2 = document.createElement("p");
            p2.textContent = "Email: " + user.email;

            const p3 = document.createElement("p");
            p3.textContent = "Ciudad: " + user.city;

            datos.appendChild(h3);
            datos.appendChild(p1);
            datos.appendChild(p2);
            datos.appendChild(p3);

            resultado.appendChild(datos);

            return buscarProductos(user.id);
        })
        .then(function (productos) {

            const prodDiv = document.createElement("div");
            prodDiv.classList.add("seccion");

            const h3 = document.createElement("h3");
            h3.textContent = "Productos del Usuario";

            prodDiv.appendChild(h3);

            for (let i = 0; i < productos.length; i++) {
                const p = document.createElement("p");
                p.textContent = productos[i].name + " - $" + productos[i].price;
                prodDiv.appendChild(p);
            }

            resultado.appendChild(prodDiv);

            return buscarUltimaCompra(id);
        })
        .then(function (compra) {

            const compraDiv = document.createElement("div");
            compraDiv.classList.add("seccion");

            const h3 = document.createElement("h3");
            h3.textContent = "Última compra registrada";

            const p1 = document.createElement("p");
            p1.textContent = "Producto: " + compra.product;

            const p2 = document.createElement("p");
            p2.textContent = "Precio: $" + compra.price;

            const p3 = document.createElement("p");
            p3.textContent = "Estado: " + compra.status;

            compraDiv.appendChild(h3);
            compraDiv.appendChild(p1);
            compraDiv.appendChild(p2);
            compraDiv.appendChild(p3);

            resultado.appendChild(compraDiv);
        })
        .catch(function (error) {
            resultado.textContent = error;
        })
        .finally(function () {
            document.getElementById("userId").value = "";
        });
});