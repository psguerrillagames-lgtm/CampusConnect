package com.campusconnect.exception;

/**
 * Thrown when a requested campus item cannot be found.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
