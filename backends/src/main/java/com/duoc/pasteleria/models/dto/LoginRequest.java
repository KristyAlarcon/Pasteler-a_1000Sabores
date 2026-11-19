package com.duoc.pasteleria.models.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String password;
}
