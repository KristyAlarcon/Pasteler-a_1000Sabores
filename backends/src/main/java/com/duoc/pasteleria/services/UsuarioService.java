package com.duoc.pasteleria.services;

import java.util.List;

import org.springframework.stereotype.Service;

import com.duoc.pasteleria.models.entities.Usuario;
import com.duoc.pasteleria.repository.UsuarioRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public List<Usuario> listar() {
        return usuarioRepository.findAll();
    }
}
