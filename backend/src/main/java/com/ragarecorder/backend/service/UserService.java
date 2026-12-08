
package com.ragarecorder.backend.service;
import com.ragarecorder.backend.dto.LoginResponse;
import com.ragarecorder.backend.dto.UserProfileResponse;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.ragarecorder.backend.repository.UserRepository;
import com.ragarecorder.backend.entity.User;
import com.ragarecorder.backend.dto.SignUpRequest;
import com.ragarecorder.backend.dto.LoginRequest;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String signup(SignUpRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already registered!";
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        userRepository.save(user);

        return "Registration successful!";
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            return new LoginResponse("Email not registered!", null, null, null);
        }

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return new LoginResponse("Incorrect password!", null, null, null);
        }

        return new LoginResponse(
                "Login successful!",
                user.getId(),
                user.getName(),
                user.getEmail()
        );
    }
    
    public UserProfileResponse getProfile(String email) {

        User user = userRepository.findByEmail(email).orElse(null);

        if (user == null) {
            return null;
        }

        return new UserProfileResponse(
            user.getId(),
            user.getName(),
            user.getEmail()
        );
    }
}
