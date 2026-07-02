import { Component, input, output } from '@angular/core';
import { Producto } from '../models/producto.model';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './card-producto.html',
})
export class CardProducto {
  producto = input.required<Producto>();

  agregar = output<Producto>();

  agregarAlCarrito(producto: Producto): void {
    this.agregar.emit(producto);
  }
}