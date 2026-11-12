
package com.menoss;

import com.menoss.service.UsuarioService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class UsuarioServiceTest {

    private UsuarioService usuarioService;

    @BeforeEach
    void configurar() {
        usuarioService = new UsuarioService();
    }

    // PU-01: Registro exitoso
    @Test
    void testRegistroExitoso() {
        String resultado = usuarioService.registrar(
            "Rodrigo",
            "rodrigo@gmail.com",
            "Clave12345"
        );

        assertEquals("Registro exitoso", resultado);
    }

    // PU-02: Correo duplicado
    @Test
    void testCorreoDuplicado() {
        usuarioService.registrar(
            "Rodrigo",
            "rodrigo@gmail.com",
            "Clave12345"
        );

        String resultado = usuarioService.registrar(
            "Otro usuario",
            "rodrigo@gmail.com",
            "Clave67890"
        );

        assertEquals(
            "El correo ya está registrado",
            resultado
        );
    }

    // PU-03: Correo inválido
    @Test
    void testCorreoInvalido() {
        String resultado = usuarioService.registrar(
            "Rodrigo",
            "correoinvalido",
            "Clave12345"
        );

        assertEquals(
            "Correo electrónico inválido",
            resultado
        );
    }

    // PU-04: Contraseña demasiado corta
    @Test
    void testPasswordCorto() {
        String resultado = usuarioService.registrar(
            "Rodrigo",
            "rodrigo@gmail.com",
            "1234567"
        );

        assertEquals(
            "Contraseña demasiado corta",
            resultado
        );
    }

    // PU-05: Inicio de sesión exitoso
    @Test
    void testLoginExitoso() {
        usuarioService.registrar(
            "Rodrigo",
            "rodrigo@gmail.com",
            "Clave12345"
        );

        boolean resultado = usuarioService.validarLogin(
            "rodrigo@gmail.com",
            "Clave12345"
        );

        assertTrue(resultado);
    }

    // PU-06: Contraseña incorrecta
    @Test
    void testLoginIncorrecto() {
        usuarioService.registrar(
            "Rodrigo",
            "rodrigo@gmail.com",
            "Clave12345"
        );

        boolean resultado = usuarioService.validarLogin(
            "rodrigo@gmail.com",
            "Incorrecta123"
        );

        assertFalse(resultado);
    }
}
