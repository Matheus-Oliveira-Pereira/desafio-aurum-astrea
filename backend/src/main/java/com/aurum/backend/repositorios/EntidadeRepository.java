package com.aurum.backend.repositorios;

import com.aurum.backend.entidades.superclasses.Entidade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.NoRepositoryBean;

import java.util.UUID;

@NoRepositoryBean
public interface EntidadeRepository<T extends Entidade> extends JpaRepository<T, UUID>, JpaSpecificationExecutor<T> {
}
