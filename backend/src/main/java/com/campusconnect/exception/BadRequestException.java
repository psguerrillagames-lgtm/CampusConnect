package com.campusconnect.exception;

/**
 * Thrown when an API request violates domain rules (for example, matching on a LOST item).
 */
public class BadRequestException extends RuntimeException {

    public BadRequestException(String message) {
        super(message);
    }
}
