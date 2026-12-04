package com.taskmanagement.backend.dto;

import com.taskmanagement.backend.entity.Task;
import com.taskmanagement.backend.entity.TaskPriority;
import com.taskmanagement.backend.entity.TaskStatus;

import java.time.LocalDate;

/** Read-only representation of a {@link Task} returned by the API. */
public record TaskResponse(
        Long id,
        String title,
        TaskStatus status,
        TaskPriority priority,
        LocalDate dueDate) {

    public static TaskResponse from(Task task) {
        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getStatus(),
                task.getPriority(),
                task.getDueDate());
    }
}
