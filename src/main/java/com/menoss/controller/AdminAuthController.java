
package com.menoss.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.menoss.security.JwtService;
import com.menoss.service.AdminAuthService;

@RestController
@RequestMapping("/api/auth")
public class AdminAuthController {

    private final AdminAuthService adminAuthService;
    private final JwtService jwtService;

    public AdminAuthController(
            AdminAuthService adminAuthService,
            JwtService jwtService) {

        this.adminAuthService = adminAuthService;
        this.jwtService = jwtService;
    }

    public record LoginRequest(
            String correo,
            String password
    ) {}

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody LoginRequest request) {

        if (!adminAuthService.validarAdmin(
                request.correo(),
                request.password())) {

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of(
                            "mensaje",
                            "Credenciales incorrectas"
                    ));
        }

        String token = jwtService.generarToken(
                request.correo().trim()
        );

        return ResponseEntity.ok(
                Map.of(
                        "token", token,
                        "tipo", "Bearer",
                        "expiraEn", 3600
                )
        );
    }
}
