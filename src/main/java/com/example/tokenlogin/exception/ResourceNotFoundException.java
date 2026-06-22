package com.example.tokenlogin.exception;

/** Sollevata quando una risorsa richiesta non esiste. */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
