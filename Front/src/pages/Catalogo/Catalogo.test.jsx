import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Catalogo from './Catalogo';

// Datos que devolvería el backend (GET /web/productos y GET /web/categorias)
const { categorias, productos } = vi.hoisted(() => {
  const categorias = [
    { id: 1, nombre: 'Tortas Cuadradas' },
    { id: 2, nombre: 'Tortas Circulares' },
    { id: 3, nombre: 'Postres Individuales' },
    { id: 4, nombre: 'Productos Sin Azúcar' },
    { id: 5, nombre: 'Pastelería Tradicional' },
    { id: 6, nombre: 'Productos Sin Gluten' },
    { id: 7, nombre: 'Productos Vegana' },
    { id: 8, nombre: 'Tortas Especiales' },
  ];
  const p = (codigo, nombre, tipo, precio, icono, categoriaId) => ({
    codigo, nombre, tipo, precio, icono, descripcion: 'Descripción de ' + nombre,
    categoria: categorias.find((c) => c.id === categoriaId),
  });
  const productos = [
    p('TC001', 'Torta Cuadrada de Chocolate', 'cuadrada', 45000, 'cake', 1),
    p('TC002', 'Torta Cuadrada de Frutas', 'cuadrada', 50000, 'cake', 1),
    p('TT001', 'Torta Circular de Vainilla', 'circular', 40000, 'cake', 2),
    p('TT002', 'Torta Circular de Manjar', 'circular', 42000, 'cake', 2),
    p('PI001', 'Mousse de Chocolate', 'individual', 5000, 'icecream', 3),
    p('PI002', 'Tiramisú Clásico', 'individual', 5500, 'icecream', 3),
    p('PSA001', 'Torta Sin Azúcar de Naranja', null, 48000, 'eco', 4),
    p('PSA002', 'Cheesecake Sin Azúcar', null, 47000, 'eco', 4),
    p('PT001', 'Empanada de Manzana', null, 3000, 'bakery_dining', 5),
    p('PT002', 'Tarta de Santiago', null, 6000, 'bakery_dining', 5),
    p('PG001', 'Brownie Sin Gluten', null, 4000, 'grain', 6),
    p('PG002', 'Pan Sin Gluten', null, 3500, 'grain', 6),
    p('PV001', 'Torta Vegana de Chocolate', null, 50000, 'spa', 7),
    p('PV002', 'Galletas Veganas de Avena', null, 4500, 'spa', 7),
    p('TE001', 'Torta Especial de Cumpleaños', null, 55000, 'celebration', 8),
    p('TE002', 'Torta Especial de Boda', null, 60000, 'celebration', 8),
  ];
  return { categorias, productos };
});

vi.mock('../../api/productosApi', () => ({
  obtenerProductos: vi.fn(() => Promise.resolve(productos)),
}));

vi.mock('../../api/categoriaApi', () => ({
  obtenerCategorias: vi.fn(() => Promise.resolve(categorias)),
}));

// Catalogo usa Link y useNavigate (en la Navbar), por eso va dentro de un Router
function renderizarCatalogo() {
  return render(<MemoryRouter><Catalogo /></MemoryRouter>);
}

// Nombres de los productos que se ven en pantalla, en orden
function nombresVisibles(container) {
  return Array.from(container.querySelectorAll('#grid-productos .card p:first-of-type'))
    .map((p) => p.textContent);
}

describe('Catalogo', () => {

  beforeEach(() => {
    localStorage.clear();
  });

  // Prueba 4 (renderizado de lista): muestra una tarjeta por cada producto que llega del backend
  it('muestra los 16 productos del catálogo', async () => {
    const { container } = renderizarCatalogo();

    expect(await screen.findByText('16 producto(s) encontrado(s).')).toBeInTheDocument();
    expect(container.querySelectorAll('#grid-productos .card')).toHaveLength(16);
  });

  // Prueba 5 (estado y evento): al elegir una categoría, solo quedan los productos de esa categoría
  it('filtra los productos por categoría', async () => {
    const { container } = renderizarCatalogo();
    await screen.findByText('16 producto(s) encontrado(s).');

    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: '7' } });

    expect(container.querySelectorAll('#grid-productos .card')).toHaveLength(2);
    expect(nombresVisibles(container)).toEqual(['Torta Vegana de Chocolate', 'Galletas Veganas de Avena']);
  });

  // Prueba 6 (lógica): ordena los productos por precio de menor a mayor y de mayor a menor
  it('ordena los productos por precio', async () => {
    const { container } = renderizarCatalogo();
    await screen.findByText('16 producto(s) encontrado(s).');
    const ordenar = screen.getByLabelText('Ordenar por');

    fireEvent.change(ordenar, { target: { value: 'menor-precio' } });
    expect(nombresVisibles(container)[0]).toBe('Empanada de Manzana');

    fireEvent.change(ordenar, { target: { value: 'mayor-precio' } });
    expect(nombresVisibles(container)[0]).toBe('Torta Especial de Boda');
  });
});
