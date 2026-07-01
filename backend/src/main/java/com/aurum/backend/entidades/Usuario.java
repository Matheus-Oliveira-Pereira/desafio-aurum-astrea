package com.aurum.backend.entidades;

import com.aurum.backend.entidades.superclasses.Entidade;
import com.aurum.backend.enums.Role;
import com.aurum.backend.enums.StatusUsuario;
import com.aurum.backend.interfaces.Desativavel;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Collection;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "USUARIO")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Usuario extends Entidade implements UserDetails, Desativavel {

    @NotBlank(message = "Nome é obrigatório")
    private String nome;

    @NotBlank(message = "E-mail é obrigatório")
    @Email(message = "E-mail inválido")
    @Column(unique = true)
    private String email;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Size(min = 4, message = "Senha deve ter no mínimo 4 caracteres")
    private String senha;

    @Enumerated(EnumType.STRING)
    private StatusUsuario status;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(
            name = "USUARIO_ROLES",
            joinColumns = @JoinColumn(name = "usuario_id")
    )
    @Column(name = "role")
    @Enumerated(EnumType.STRING)
    private Set<Role> roles = new HashSet<>();

    @PrePersist
    @PreUpdate
    private void encriptarSenha() {
        if (senha != null && !senha.startsWith("$2a$") && !senha.startsWith("$2b$")) {
            senha = new BCryptPasswordEncoder().encode(senha);
        }
    }

    @Override
    public void desativar() {
        this.status = StatusUsuario.INATIVO;
    }

    @Override
    public void restaurar() {
        this.status = StatusUsuario.ATIVO;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return new HashSet<>(roles);
    }

    @Override
    @JsonIgnore
    public String getPassword() {
        return senha;
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return status == StatusUsuario.ATIVO;
    }

    @Override
    public boolean isAccountNonLocked() {
        return status == StatusUsuario.ATIVO;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return status == StatusUsuario.ATIVO;
    }

    @Override
    public boolean isEnabled() {
        return status == StatusUsuario.ATIVO;
    }
}
