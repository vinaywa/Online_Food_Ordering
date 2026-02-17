package com.food.model;

import jakarta.persistence.*;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "orders")
public class Orders {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "order_time", updatable = false)
    @org.hibernate.annotations.CreationTimestamp
    private Timestamp orderTime;
    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<OrderItem> orderItems = new ArrayList<>();


    // Getters and Setters
    public int getId() { return id; }

    public void setCustomer(Customer customer) { this.customer = customer; }
  // assumed field in Order class

    public Customer getCustomer() {
        return customer;
    }

    public Timestamp getOrderTime() { return orderTime; }

    public OrderItem[] getOrderItems() {
 return orderItems.toArray(new OrderItem[0]);
    }
}
