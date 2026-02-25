// Función que retorna una promesa
function getUsers() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulamos que todo sale bien (podríamos agregar una condición de error)
            const exito = true; // Cambiar a false para probar el error
            
            if (exito) {
                const usuarios = [
                    { id: 1, nombre: "Ana García" },
                    { id: 2, nombre: "Carlos López" },
                    { id: 3, nombre: "María Rodríguez" }
                ];
                resolve(usuarios);
            } else {
                reject("Error al cargar los usuarios del servidor");
            }
        }, 2000);
    });
}

// Función asíncrona para cargar usuarios
async function loadUsers() {
    try {
        console.log("Cargando usuarios...");
        const usuarios = await getUsers();
        console.log("Usuarios cargados exitosamente:");
        usuarios.forEach(usuario => {
            console.log(`ID: ${usuario.id}, Nombre: ${usuario.nombre}`);
        });
    } catch (error) {
        console.log("Error:", error);
    }
}

// Ejecutar la función
loadUsers();