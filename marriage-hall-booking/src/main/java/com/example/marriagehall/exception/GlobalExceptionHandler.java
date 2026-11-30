package com.example.marriagehall.exception;
import org.springframework.http.*;import org.springframework.web.bind.MethodArgumentNotValidException;import org.springframework.web.bind.annotation.*;import java.util.*;
@RestControllerAdvice
public class GlobalExceptionHandler {
 @ExceptionHandler(NotFoundException.class) public ResponseEntity<Map<String,String>> notFound(NotFoundException e){return response(HttpStatus.NOT_FOUND,e.getMessage());}
 @ExceptionHandler({ConflictException.class}) public ResponseEntity<Map<String,String>> conflict(RuntimeException e){return response(HttpStatus.CONFLICT,e.getMessage());}
 @ExceptionHandler({IllegalArgumentException.class}) public ResponseEntity<Map<String,String>> badRequest(IllegalArgumentException e){return response(HttpStatus.BAD_REQUEST,e.getMessage());}
 @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<Map<String,String>> validation(MethodArgumentNotValidException e){String msg=e.getBindingResult().getFieldErrors().stream().map(x->x.getField()+": "+x.getDefaultMessage()).findFirst().orElse("Invalid request");return response(HttpStatus.BAD_REQUEST,msg);}
 @ExceptionHandler(Exception.class) public ResponseEntity<Map<String,String>> serverError(Exception e){return response(HttpStatus.INTERNAL_SERVER_ERROR,"Unexpected server error. Check application logs.");}
 private ResponseEntity<Map<String,String>> response(HttpStatus s,String m){return ResponseEntity.status(s).body(Map.of("error",m));}
}
