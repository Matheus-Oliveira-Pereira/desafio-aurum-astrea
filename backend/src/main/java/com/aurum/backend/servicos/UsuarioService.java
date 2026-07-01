package com.aurum.backend.servicos;

import com.aurum.backend.entidades.Usuario;
import com.aurum.backend.exceptions.EntidadeNaoEncontradaException;
import com.aurum.backend.repositorios.UsuarioRepository;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService extends EntidadeService<Usuario, UsuarioRepository> {

    public Usuario findByEmail(String email) {
        return repository.findByEmail(email)
                .orElseThrow(() -> new EntidadeNaoEncontradaException("Usuário não encontrado com email: " + email));
    }
}
