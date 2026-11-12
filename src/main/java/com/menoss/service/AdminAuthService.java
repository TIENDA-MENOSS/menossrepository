
package com.menoss.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminAuthService {

    private final BCryptPasswordEncoder encoder =
            new BCryptPasswordEncoder();

    private final String adminCorreo;
    private final String adminPasswordHash;

    public AdminAuthService(
            @Value("${menoss.admin.correo}") String adminCorreo,
            @Value("${menoss.admin.password-hash}") String adminPasswordHash) {

        this.adminCorreo = adminCorreo;
        this.adminPasswordHash = adminPasswordHash;
    }

    public boolean validarAdmin(String correo, String password) {

        if (correo == null || password == null) {
            return false;
        }

        return adminCorreo.equalsIgnoreCase(correo.trim())
                && encoder.matches(password, adminPasswordHash);
    }
}
