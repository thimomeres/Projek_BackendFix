package com.weborg.backend.controller;

import com.weborg.backend.model.User;
import com.weborg.backend.repository.UserRepository;
import com.weborg.backend.utils.JwtUtil; // 🔥 INI WAJIB
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class AuthController {

    private final UserRepository userRepository;

    // ================= LOGIN =================
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User req) {

        Map<String, Object> res = new HashMap<>();

        try {
            // 🔥 VALIDASI INPUT
            if (req == null || req.getUsername() == null || req.getPassword() == null) {
                return response("ERROR", "DATA_TIDAK_LENGKAP");
            }

            User user = userRepository.findByUsername(req.getUsername())
                    .orElse(null);

            if (user == null) {
                return response("ERROR", "USER_NOT_FOUND");
            }

            if (!user.getPassword().equals(req.getPassword())) {
                return response("ERROR", "PASSWORD_SALAH");
            }

            // 🔥 GENERATE JWT
            String token = JwtUtil.generateToken(
                    user.getUsername(),
                    user.getRole()
            );

            res.put("status", "SUCCESS");
            res.put("token", token);
            res.put("role", user.getRole());
            res.put("username", user.getUsername());

            return res;

        } catch (Exception e) {
            e.printStackTrace();
            return response("ERROR", "SERVER_ERROR");
        }
    }

    // ================= REGISTER =================
    @PostMapping("/register")
public Map<String, Object> register(@RequestBody User req) {

    try {
        if (req == null || req.getUsername() == null || req.getPassword() == null
                || req.getNim() == null || req.getInterest() == null) {
            return response("ERROR", "DATA_TIDAK_LENGKAP");
        }

        Optional<User> existing = userRepository.findByUsername(req.getUsername());

        if (existing.isPresent()) {
            return response("ERROR", "USERNAME_SUDAH_DIGUNAKAN");
        }

        User newUser = new User();
        newUser.setUsername(req.getUsername());
        newUser.setPassword(req.getPassword());
        newUser.setRole("user");
        newUser.setNim(req.getNim());
        newUser.setInterest(req.getInterest());

        userRepository.save(newUser);

        System.out.println("===== DEBUG REGISTER =====");
        System.out.println("USERNAME: " + req.getUsername());
        System.out.println("NIM: " + req.getNim());
        System.out.println("INTEREST: " + req.getInterest());
        System.out.println("==========================");

        return response("SUCCESS", "REGISTER_BERHASIL");

    } catch (Exception e) {
        e.printStackTrace();
        return response("ERROR", "SERVER_ERROR");
    }
}
    // ================= HELPER =================
    private Map<String, Object> response(String status, String message) {
        Map<String, Object> res = new HashMap<>();
        res.put("status", status);
        res.put("message", message);
        return res;
    }
}

// kalau mau strat data base sudo /Applications/XAMPP/xamppfiles/xampp startmysql
