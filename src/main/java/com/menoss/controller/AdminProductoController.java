
package com.menoss.controller;

import com.menoss.model.Producto;
import com.menoss.repository.ProductoRepository;

import com.menoss.dto.ProductoRequest;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/productos")
public class AdminProductoController {

    private final ProductoRepository productoRepository;

    public AdminProductoController(
            ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    @GetMapping
    public ResponseEntity<Page<Producto>> listarProductos(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {

        // Validar los parámetros de paginación
        if (page < 0 || size < 1 || size > 100) {
            return ResponseEntity.badRequest().build();
        }

        PageRequest paginacion = PageRequest.of(
                page,
                size,
                Sort.by("id").ascending()
        );

        Page<Producto> productos =
                productoRepository.findAll(paginacion);

        return ResponseEntity.ok(productos);
    }

@PostMapping
public ResponseEntity<Producto> registrarProducto(
        @Valid @RequestBody ProductoRequest datos) {

    Producto producto = new Producto();

    producto.setNombre(datos.nombre());
    producto.setDescripcion(datos.descripcion());
    producto.setPrecio(datos.precio());
    producto.setStock(datos.stock());
    producto.setCategoria(datos.categoria());

    Producto guardado = productoRepository.save(producto);

    return ResponseEntity
            .status(201)
            .body(guardado);
}

}