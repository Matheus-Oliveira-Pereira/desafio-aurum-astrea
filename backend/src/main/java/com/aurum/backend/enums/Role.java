package com.aurum.backend.enums;

import org.springframework.security.core.GrantedAuthority;

public enum Role implements GrantedAuthority {
    USRA,
    USRB,
    USRC,
    USRD;

    @Override
    public String getAuthority() {
        return "ROLE_" + name();
    }
}
