package com.food.repository;

import com.food.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Integer> {
    // Find order items by order id with MenuItem eagerly loaded
    @Query("SELECT oi FROM OrderItem oi JOIN FETCH oi.menuItem mi JOIN FETCH mi.restaurant WHERE oi.order.id = :orderId")
    List<OrderItem> findByOrderId(@Param("orderId") int orderId);
}
