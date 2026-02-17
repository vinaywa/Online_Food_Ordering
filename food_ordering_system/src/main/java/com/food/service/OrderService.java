package com.food.service;

import com.food.model.Customer;
import com.food.model.MenuItem;
import com.food.model.OrderItem;
import com.food.model.Orders;
import com.food.repository.CustomerRepository;
import com.food.repository.MenuItemRepository;
import com.food.repository.OrderItemRepository;
import com.food.repository.OrderRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class OrderService {
    private final OrderRepository orderRepository;
    private final CustomerRepository customerRepository;
    private final MenuItemRepository menuItemRepository;
    private final OrderItemRepository orderItemRepository;


    public OrderService(OrderRepository orderRepository,
                        CustomerRepository customerRepository,
                        MenuItemRepository menuItemRepository,
                        OrderItemRepository orderItemRepository) {
        this.orderRepository = orderRepository;
        this.customerRepository = customerRepository;
        this.menuItemRepository = menuItemRepository;
        this.orderItemRepository = orderItemRepository;
    }

    // Create a new order

    @Transactional
    public Orders createOrder(Orders order) {
        // Save the order
        Orders savedOrder = orderRepository.save(order);

        // Refresh the entity to get database-generated fields like orderTime
       // Ensure all changes are pushed to DB
        return orderRepository.findById(savedOrder.getId()).orElse(savedOrder);
    }


    // Add an item to an existing order
    @Transactional
    public OrderItem addOrderItem(Orders order, MenuItem menuItem, int quantity) {
        OrderItem orderItem = new OrderItem();
        orderItem.setOrder(order);
        orderItem.setMenuItem(menuItem);
        orderItem.setQuantity(quantity);
        return orderItemRepository.save(orderItem);
    }

    // Get all orders for a customer
    public List<Orders> getOrdersByCustomer(Customer customer) {
        return orderRepository.findByCustomer(customer);
    }

    // Get all MenuItems of an order
    public List<OrderItem> getOrderedItemsByOrderId(int orderId) {
        return orderItemRepository.findByOrderId(orderId);
    }


    public Orders getOrderById(int orderId) {
        return orderRepository.findById(orderId).orElse(null);
    }
    // Calculate total price of an order
    public double calculateOrderTotal(int orderId) {
        List<OrderItem> orderItems = orderItemRepository.findByOrderId(orderId);
        double total = 0.0;
        for (OrderItem item : orderItems) {
            total += item.getMenuItem().getPrice().doubleValue() * item.getQuantity();
        }
        return total;
    }

    public Map<String, Object> getOrderBill(int orderId) {
        Orders order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        Customer customer = order.getCustomer();

        List<Map<String, Object>> itemDetailsList = new ArrayList<>();
        BigDecimal total = BigDecimal.ZERO; // use BigDecimal for total

        for (OrderItem orderItem : order.getOrderItems()) {
            Map<String, Object> itemMap = new HashMap<>();
            itemMap.put("menuItemId", orderItem.getMenuItem().getId());
            itemMap.put("menuItemName", orderItem.getMenuItem().getName());
            itemMap.put("quantity", orderItem.getQuantity());
            itemMap.put("price", orderItem.getMenuItem().getPrice());
            itemMap.put("restaurantId", orderItem.getMenuItem().getRestaurant().getId());
            itemMap.put("restaurantName", orderItem.getMenuItem().getRestaurant().getName());

            itemDetailsList.add(itemMap);

            // Multiply quantity * price using BigDecimal
            BigDecimal itemTotal = orderItem.getMenuItem().getPrice()
                    .multiply(BigDecimal.valueOf(orderItem.getQuantity()));

            total = total.add(itemTotal);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("orderId", order.getId());
        response.put("customerId", customer.getId());
        response.put("customerName", customer.getName());
        response.put("items", itemDetailsList);
        response.put("totalBill", total);

        return response;
    }


}
