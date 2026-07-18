package com.example.demo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

      private String firstName;
    private String lastName;
    private String email;
    private String department;
    private double salary;

    // @NotBlank(message = "First Name is required")
    // private String firstName;

    // @NotBlank(message = "Last Name is required")
    // private String lastName;

    // @Email(message = "Invalid Email Format")
    // @NotBlank(message = "Email is required")
    // private String email;

    // @NotBlank(message = "Department is required")
    // private String department;

    // @Positive(message = "Salary must be greater than 0")
    // private double salary;
}