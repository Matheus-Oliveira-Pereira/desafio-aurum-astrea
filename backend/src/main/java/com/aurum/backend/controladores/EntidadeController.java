package com.aurum.backend.controladores;

import com.aurum.backend.entidades.superclasses.Entidade;
import com.aurum.backend.servicos.EntidadeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;
import java.util.UUID;

public abstract class EntidadeController<T extends Entidade, S extends EntidadeService<T, ?>> {

    @Autowired
    protected S service;

    @GetMapping("/{id}")
    public ResponseEntity<T> buscar(@PathVariable UUID id) {
        return ResponseEntity.ok(service.buscar(id));
    }

    @GetMapping
    public ResponseEntity<List<T>> listar() {
        return ResponseEntity.ok(service.listar());
    }

    @PostMapping
    public ResponseEntity<T> salvar(@Valid @RequestBody T entity) {
        return ResponseEntity.ok(service.salvar(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<T> atualizar(@PathVariable UUID id, @Valid @RequestBody T entity) {
        T existing = service.buscar(id);
        service.copyProperties(entity, existing);
        return ResponseEntity.ok(service.salvar(existing));
    }

    @PatchMapping("/{id}/desativar")
    public ResponseEntity<Void> desativar(@PathVariable UUID id) {
        service.desativar(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/restaurar")
    public ResponseEntity<Void> restaurar(@PathVariable UUID id) {
        service.restaurar(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluir(@PathVariable UUID id) {
        service.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
