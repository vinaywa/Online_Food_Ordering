package com.food.model;

import jakarta.persistence.*;

@Entity
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    private String name;
    private String contact;
    private String salt;

    // Getters and setters





    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getName() { return username; }

    public int getId(){ return id ;}

    public String getSalt() { return salt; }
    public void setSalt(String salt) { this.salt = salt; }
}
