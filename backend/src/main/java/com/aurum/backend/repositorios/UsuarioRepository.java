package com.aurum.backend.repositorios;

import com.aurum.backend.entidades.Usuario;

import java.util.Optional;

public interface UsuarioRepository extends EntidadeRepository<Usuario> {

    Optional<Usuario> findByEmail(String email);
}
