package com.example.tokenlogin.dto;

import java.util.List;

/**
 * Risposta di login/registrazione: contiene il token JWT da usare nelle
 * chiamate successive come header "Authorization: Bearer <token>".
 */
public record AuthResponse(
        String token,
        String tokenType,
        long expiresInMs,
        String username,
        List<String> authorities) {
}
