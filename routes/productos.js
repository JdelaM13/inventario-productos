const express = require('express');
const router = express.Router();
const Producto = require('../models/producto');

// Crear un producto
router.post('/', async (req, res) => {
  try {
    const nuevoProducto = new Producto(req.body);
    const guardado = await nuevoProducto.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
});

// Obtener todos los productos
router.get('/', async (req, res) => {
  try {
    const productos = await Producto.find();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// Obtener un producto por ID
router.get('/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json(producto);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// Actualizar un producto por ID
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!actualizado) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ mensaje: error.message });
  }
});

// Eliminar un producto por ID
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Producto.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

// Endpoint de negocio: actualizar stock de varios productos
router.put('/actualizar-stock', async (req, res) => {
  const productosActualizar = req.body; // Array de { id, cantidad }
  if (!Array.isArray(productosActualizar)) {
    return res.status(400).json({ mensaje: 'Se debe enviar un array de productos' });
  }

  try {
    const resultados = [];
    for (const prod of productosActualizar) {
      const actualizado = await Producto.findByIdAndUpdate(
        prod.id,
        { cantidad: prod.cantidad },
        { new: true }
      );
      if (actualizado) resultados.push(actualizado);
    }
    res.json({ mensaje: 'Stock actualizado', productos: resultados });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
});

module.exports = router;