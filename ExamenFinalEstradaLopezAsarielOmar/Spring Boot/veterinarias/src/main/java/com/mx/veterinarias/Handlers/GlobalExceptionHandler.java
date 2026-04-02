package com.mx.veterinarias.Handlers;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import com.mx.veterinarias.DTOs.ErrorResponse;
import com.mx.veterinarias.Exception.BusinessException;

import jakarta.validation.ConstraintViolationException;

@ControllerAdvice
public class GlobalExceptionHandler {

    //Aqui generamos un nuevo formato para cuando capturamos la fecha
    private static final DateTimeFormatter DATE_FORMATER = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

    //Generamos un metodo para validar las excepciones de nuestro Request
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponse> handleValidationException(MethodArgumentNotValidException ex){
        Map<String, String> errors = new HashMap<>();

        ex.getBindingResult().getAllErrors().forEach(error -> {
            String errorName = ((FieldError)error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(errorName, errorMessage);
        });

        ErrorResponse errorResponse = ErrorResponse.builder()
            .timestamp(LocalDateTime.now().format(DATE_FORMATER))
            .status(HttpStatus.BAD_REQUEST.value())
            .message("Error de validacion en los campos")
            .errors(errors)
            .build();
    return ResponseEntity.badRequest().body(errorResponse);
    }

    /*Capturar violaciones de restricciones de parametros directos @PathVariable o @RequestParam */
    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ErrorResponse> handleConstraintViolationException(ConstraintViolationException ex){
        Map<String, String> errors = new HashMap<>();

        ex.getConstraintViolations().forEach(violation ->{
            String errorName = extractFieldName(violation.getPropertyPath().toString());
            String errorMessage = violation.getMessage();
            errors.put(errorName, errorMessage);
        });

        ErrorResponse errorResponse = ErrorResponse.builder()
            .timestamp(LocalDateTime.now().format(DATE_FORMATER))
            .status(HttpStatus.BAD_REQUEST.value())
            .message("Error de validacion en los campos")
            .errors(errors)
            .build();
        return ResponseEntity.badRequest().body(errorResponse);
    }

    //Manejar la exception personalizado de la logica de negocios
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResponse> handleBusinessException(BusinessException ex){
        ErrorResponse errorResponse = ErrorResponse.builder()
            .timestamp(LocalDateTime.now().format(DATE_FORMATER))
            .status(HttpStatus.BAD_REQUEST.value())
            .message(ex.getMessage())
            .build();
        return ResponseEntity.badRequest().body(errorResponse);
    }

    //Manejo de error cuando el JSON no este bien formado(falta de una llave o una coma)
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleHttpMessageNotReadable(HttpMessageNotReadableException ex){
        ErrorResponse errorResponse = ErrorResponse.builder()
            .timestamp(LocalDateTime.now().format(DATE_FORMATER))
            .status(HttpStatus.BAD_REQUEST.value())
            .message("Error en el formato de peticion")
            .errors(Map.of("error", "El cuerpo de la peticion no es valido"))
            .build();
            return ResponseEntity.badRequest().body(errorResponse);
    }

    /*Red de seguridad para cualquier otro error no previsto(nullPointerException) devuelva un error 500
    para no exponer detalles tecnicos al cliente*/
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleGenericExceptions(Exception ex){
        ex.printStackTrace();//Imprime el stacktrace en la consola del servidor para que el dev(developer) pueda resolverlo

        ErrorResponse errorResponse = ErrorResponse.builder()
            .timestamp(LocalDateTime.now().format(DATE_FORMATER))
            .status(HttpStatus.INTERNAL_SERVER_ERROR.value())
            .message("Error interno del servidor")
            .build();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
    }
    //Metodo auxiliar para limpiar el nombre del campo con errores de validacion, eliminando prefijos de metodos o clases
    private String extractFieldName(String propertyPath){
        if(propertyPath.contains(".")){
            return propertyPath.substring(propertyPath.lastIndexOf(".")+1);
        }
            return propertyPath;
        }
}
