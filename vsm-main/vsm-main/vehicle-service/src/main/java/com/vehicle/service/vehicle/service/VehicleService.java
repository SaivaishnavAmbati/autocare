package com.vehicle.service.vehicle.service;

import com.vehicle.service.vehicle.dto.VehicleDto;
import com.vehicle.service.vehicle.entity.Vehicle;
import com.vehicle.service.vehicle.exception.ResourceNotFoundException;
import com.vehicle.service.vehicle.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;

    public VehicleDto createVehicle(VehicleDto vehicleDto) {
        Vehicle vehicle = Vehicle.builder()
                .customerId(vehicleDto.getCustomerId())
                .make(vehicleDto.getMake())
                .model(vehicleDto.getModel())
                .year(vehicleDto.getYear())
                .licensePlate(vehicleDto.getLicensePlate())
                .build();
        
        Vehicle savedVehicle = vehicleRepository.save(vehicle);
        return mapToDto(savedVehicle);
    }

    public VehicleDto getVehicleById(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + id));
        return mapToDto(vehicle);
    }

    public List<VehicleDto> getVehiclesByCustomerId(Long customerId) {
        return vehicleRepository.findByCustomerId(customerId).stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private VehicleDto mapToDto(Vehicle vehicle) {
        return VehicleDto.builder()
                .id(vehicle.getId())
                .customerId(vehicle.getCustomerId())
                .make(vehicle.getMake())
                .model(vehicle.getModel())
                .year(vehicle.getYear())
                .licensePlate(vehicle.getLicensePlate())
                .build();
    }
}
