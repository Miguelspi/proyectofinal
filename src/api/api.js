// src/api/api.js
import { db } from "../firebaseConfig";
import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc 
} from "firebase/firestore";

// Listar todos los productos
export const listarProductos = async () => {
  try {
    console.log("🔍 Conectando a Firebase...");
    const querySnapshot = await getDocs(collection(db, "productos"));
    const productos = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: data.nombre || "Sin nombre",
        precio: data.precio || data.preciso || 0,
        stock: data.stock || 0,
        descripcion: data.descripcion || "",
        imagenUrl: data.imagenUrl || data.imagen || "/img/default-product.jpg"
      };
    });
    console.log("✅ Productos encontrados:", productos.length);
    return productos;
  } catch (error) {
    console.error("❌ Error al listar productos:", error);
    return [];
  }
};

// Obtener un producto por ID
export const obtenerProducto = async (id) => {
  try {
    console.log("🔍 Buscando producto ID:", id);
    const docRef = doc(db, "productos", id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      const producto = {
        id: docSnap.id,
        nombre: data.nombre || "Sin nombre",
        precio: data.precio || data.preciso || 0,
        stock: data.stock || 0,
        descripcion: data.descripcion || "",
        imagenUrl: data.imagenUrl || data.imagen || "/img/default-product.jpg"
      };
      console.log("✅ Producto encontrado:", producto);
      return producto;
    } else {
      console.log("❌ Producto no encontrado");
      return null;
    }
  } catch (error) {
    console.error("❌ Error al obtener producto:", error);
    return null;
  }
};

// Crear un producto
export const crearProducto = async (productoData) => {
  try {
    console.log("➕ Creando producto:", productoData);
    const docRef = await addDoc(collection(db, "productos"), {
      nombre: productoData.nombre,
      precio: Number(productoData.precio),
      stock: Number(productoData.stock) || 0,
      descripcion: productoData.descripcion || "",
      imagenUrl: productoData.imagenUrl || "",
      createdAt: new Date()
    });
    console.log("✅ Producto creado con ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("❌ Error al crear producto:", error);
    return null;
  }
};

// Actualizar un producto
export const actualizarProducto = async (id, productoData) => {
  try {
    console.log("✏️ Actualizando producto ID:", id);
    const productoRef = doc(db, "productos", id);
    await updateDoc(productoRef, {
      nombre: productoData.nombre,
      precio: Number(productoData.precio),
      stock: Number(productoData.stock) || 0,
      descripcion: productoData.descripcion || "",
      imagenUrl: productoData.imagenUrl || "",
      updatedAt: new Date()
    });
    console.log("✅ Producto actualizado correctamente");
    return true;
  } catch (error) {
    console.error("❌ Error al actualizar producto:", error);
    return false;
  }
};

// Eliminar un producto
export const eliminarProducto = async (id) => {
  try {
    console.log("🗑️ Eliminando producto ID:", id);
    await deleteDoc(doc(db, "productos", id));
    console.log("✅ Producto eliminado correctamente");
    return true;
  } catch (error) {
    console.error("❌ Error al eliminar producto:", error);
    return false;
  }
};