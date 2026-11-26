package com.duoc.pasteleria.services;

import java.time.LocalDate;
import java.time.Period;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.duoc.pasteleria.models.dto.AuthResponse;
import com.duoc.pasteleria.models.dto.LoginRequest;
import com.duoc.pasteleria.models.dto.RegistroRequest;
import com.duoc.pasteleria.models.entities.Usuario;
import com.duoc.pasteleria.repository.UsuarioRepository;
import com.duoc.pasteleria.security.JwtService;

@Service
public class AuthService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    public AuthResponse registrar(RegistroRequest request){
        String correo = request.getCorreo().trim().toLowerCase();
        String run = request.getRun().trim();

        if (usuarioRepository.existsByCorreo(correo)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe una cuenta registrada con ese correo.");
        }
        if (usuarioRepository.existsByRun(run)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe una cuenta registrada con ese RUN.");
        }

        Usuario usuario = new Usuario();
        usuario.setNombre(request.getNombre().trim());
        usuario.setApellido(request.getApellido().trim());
        usuario.setRun(run);
        usuario.setFechaNacimiento(request.getFechaNacimiento());
        usuario.setCorreo(correo);
        usuario.setPassword(passwordEncoder.encode(request.getPassword()));
        usuario.setCodigoPromocional(limpiarCodigo(request.getCodigoPromocional()));
        usuario.setEsEstudianteDuoc(esCorreoDuoc(correo));
        usuario.setDescuento(calcularDescuento(request.getFechaNacimiento(), usuario.getCodigoPromocional()));
        usuario.setRol("CLIENTE");

        return crearRespuesta(usuarioRepository.save(usuario));
    }

    public AuthResponse login(LoginRequest request){
        Usuario usuario = usuarioRepository.findByCorreo(request.getCorreo().trim().toLowerCase()).orElse(null);
        if (usuario == null || !passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            return null;
        }
        return crearRespuesta(usuario);
    }

    private AuthResponse crearRespuesta(Usuario usuario){
        String token = jwtService.generarToken(usuario);
        return new AuthResponse(token, "Bearer", jwtService.getExpiracionSegundos(),
                usuario.getNombre(), usuario.getCorreo(), usuario.getRol(),
                usuario.isEsEstudianteDuoc(), usuario.getDescuento());
    }

    private String limpiarCodigo(String codigo){
        if (codigo == null || codigo.isBlank()) {
            return null;
        }
        return codigo.trim().toUpperCase();
    }

    private boolean esCorreoDuoc(String correo){
        return correo.endsWith("@duoc.cl") || correo.endsWith("@duocuc.cl") || correo.endsWith("@profesor.duoc.cl");
    }

    private int calcularDescuento(LocalDate fechaNacimiento, String codigo){
        int descuentoPorEdad = Period.between(fechaNacimiento, LocalDate.now()).getYears() > 50 ? 50 : 0;
        int descuentoPorCodigo = "FELICES50".equals(codigo) ? 10 : 0;
        return Math.max(descuentoPorEdad, descuentoPorCodigo);
    }

}
