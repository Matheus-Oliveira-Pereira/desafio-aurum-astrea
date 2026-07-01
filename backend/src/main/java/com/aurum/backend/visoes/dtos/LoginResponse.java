package com.aurum.backend.visoes.dtos;

public record LoginResponse(String token, String refreshToken, String email, String nome) {
}
