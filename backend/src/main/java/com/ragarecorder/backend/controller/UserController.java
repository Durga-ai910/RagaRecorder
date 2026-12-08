
package com.ragarecorder.backend.controller;
import com.ragarecorder.backend.dto.LoginResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import com.ragarecorder.backend.dto.UserProfileResponse;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;

import com.ragarecorder.backend.dto.SignUpRequest;
import com.ragarecorder.backend.dto.LoginRequest;
import com.ragarecorder.backend.service.UserService;

@RestController
@RequestMapping("/api/users")
@Validated
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/signup")
    public String signup(@Valid @RequestBody SignUpRequest request) {
        return userService.signup(request);
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return userService.login(request);
    }
    @GetMapping("/profile")
    public UserProfileResponse getProfile(@RequestParam String email) {
        return userService.getProfile(email);
    }
}
