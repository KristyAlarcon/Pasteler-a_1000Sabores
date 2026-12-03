import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import RutaProtegida from './RutaProtegida';
import { guardarSesion } from '../../auth/auth';

// Arma un JWT de mentira (solo importa el payload: el front no valida la firma)
function crearToken(rol, segundosDeVida) {
  const payload = btoa(JSON.stringify({ sub: 'a@b.cl', rol, exp: Math.floor(Date.now() / 1000) + segundosDeVida }));
  return 'cabecera.' + payload + '.firma';
}

function iniciarSesion(rol, segundosDeVida = 300) {
  guardarSesion({ token: crearToken(rol, segundosDeVida), rol, nombre: 'Prueba' });
}

// Renderiza /secreta dentro de las mismas rutas que usa la app
function renderizar(roles) {
  return render(
    <MemoryRouter initialEntries={['/secreta']}>
      <Routes>
        <Route path="/secreta" element={<RutaProtegida roles={roles}><p>contenido secreto</p></RutaProtegida>} />
        <Route path="/Login" element={<p>pantalla login</p>} />
        <Route path="/NoAutorizado" element={<p>pantalla no autorizado</p>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('RutaProtegida', () => {

  beforeEach(() => {
    localStorage.clear();
  });

  it('sin sesión redirige al login', () => {
    renderizar();
    expect(screen.getByText('pantalla login')).toBeInTheDocument();
    expect(screen.queryByText('contenido secreto')).not.toBeInTheDocument();
  });

  it('con el token vencido redirige al login', () => {
    iniciarSesion('ADMIN', -10);
    renderizar(['ADMIN']);
    expect(screen.getByText('pantalla login')).toBeInTheDocument();
  });

  it('un CLIENTE no puede entrar a una ruta de ADMIN', () => {
    iniciarSesion('CLIENTE');
    renderizar(['ADMIN']);
    expect(screen.getByText('pantalla no autorizado')).toBeInTheDocument();
    expect(screen.queryByText('contenido secreto')).not.toBeInTheDocument();
  });

  it('un ADMIN entra a una ruta de ADMIN', () => {
    iniciarSesion('ADMIN');
    renderizar(['ADMIN']);
    expect(screen.getByText('contenido secreto')).toBeInTheDocument();
  });

  it('sin lista de roles basta con tener sesión', () => {
    iniciarSesion('CLIENTE');
    renderizar();
    expect(screen.getByText('contenido secreto')).toBeInTheDocument();
  });
});
