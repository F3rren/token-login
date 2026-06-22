package com.example.tokenlogin.exception;

/** Sollevata quando si tenta di creare una risorsa gia' esistente (es. username/email). */
public class DuplicateResourceException extends RuntimeException {

    public DuplicateResourceException(String message) {
        super(message);
    }
}
