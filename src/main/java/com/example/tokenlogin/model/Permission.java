package com.example.tokenlogin.model;

/**
 * Permessi granulari assegnabili ai ruoli (RBAC).
 * Ogni permesso diventa una GrantedAuthority utilizzabile con
 * {@code @PreAuthorize("hasAuthority('USER_DELETE')")}.
 */
public enum Permission {
    USER_READ,
    USER_WRITE,
    USER_DELETE,
    ADMIN_READ,
    ADMIN_WRITE
}
