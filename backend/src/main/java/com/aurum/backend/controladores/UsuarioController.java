package com.aurum.backend.controladores;

import com.aurum.backend.entidades.Usuario;
import com.aurum.backend.servicos.UsuarioService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController extends EntidadeController<Usuario, UsuarioService> {
}
