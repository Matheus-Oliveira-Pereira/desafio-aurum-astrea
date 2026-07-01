package com.aurum.backend.configuracoes;

import com.aurum.backend.entidades.Usuario;
import com.aurum.backend.enums.Role;
import com.aurum.backend.enums.StatusUsuario;
import com.aurum.backend.repositorios.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.EnumSet;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private static final String ADMIN_EMAIL = "admin@astrea.com";

    private final UsuarioRepository usuarioRepository;

    @Override
    @Transactional
    public void run(String... args) {
        if (usuarioRepository.findByEmail(ADMIN_EMAIL).isPresent()) {
            return;
        }

        log.info("Criando usuário administrador padrão...");

        Usuario admin = new Usuario();
        admin.setNome("Magno");
        admin.setEmail(ADMIN_EMAIL);
        admin.setSenha("1234");
        admin.setStatus(StatusUsuario.ATIVO);
        admin.setRoles(EnumSet.allOf(Role.class));
        usuarioRepository.save(admin);

        log.info("Usuário administrador criado: {}", ADMIN_EMAIL);
    }
}
