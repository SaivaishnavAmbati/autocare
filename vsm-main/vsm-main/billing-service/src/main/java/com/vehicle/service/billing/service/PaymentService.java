package com.vehicle.service.billing.service;

import com.vehicle.service.billing.entity.Payment;
import com.vehicle.service.billing.entity.PaymentStatus;
import com.vehicle.service.billing.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;
    
    private static final String NOTIFICATION_TOPIC = "notification-topic";

    @Autowired
    public PaymentService(PaymentRepository paymentRepository, KafkaTemplate<String, String> kafkaTemplate) {
        this.paymentRepository = paymentRepository;
        this.kafkaTemplate = kafkaTemplate;
    }

    public Payment processPayment(Payment payment) {
        payment.setStatus(PaymentStatus.SUCCESSFUL);
        payment.setPaymentDate(LocalDateTime.now());
        Payment savedPayment = paymentRepository.save(payment);
        
        // Send Kafka event
        String message = String.format("PAYMENT_SUCCESSFUL: Payment of %s received for appointment %d by customer %d",
                savedPayment.getAmount(), savedPayment.getAppointmentId(), savedPayment.getCustomerId());
        
        kafkaTemplate.send(NOTIFICATION_TOPIC, savedPayment.getCustomerId().toString(), message);
        
        return savedPayment;
    }
}
