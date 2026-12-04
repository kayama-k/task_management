package com.taskmanagement.backend.service;

import com.taskmanagement.backend.dto.TaskResponse;
import com.taskmanagement.backend.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class TaskQueryService {

    private final TaskRepository taskRepository;

    public TaskQueryService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    /** Returns all tasks in id order. */
    @Transactional(readOnly = true)
    public List<TaskResponse> findAllTasks() {
        return taskRepository.findAllByOrderByIdAsc()
                .stream()
                .map(TaskResponse::from)
                .toList();
    }
}
