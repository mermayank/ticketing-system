package com.ticketing.system.dto;

import com.ticketing.system.entity.Status;
import lombok.Data;

@Data
public class UpdateStatusRequest {
    private Status status;
}