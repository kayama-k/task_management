package com.taskmanagement.backend.controller;

import com.taskmanagement.backend.dto.TaskResponse;
import com.taskmanagement.backend.service.TaskQueryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class TaskController {

    private final TaskQueryService taskQueryService;

    public TaskController(TaskQueryService taskQueryService) {
        this.taskQueryService = taskQueryService;
    }

    /** GET /api/tasks: 全タスクをid順で取得(docs/requirements.md 9.1)。 */
    @GetMapping("/api/tasks")
    public List<TaskResponse> getTasks() {
        return taskQueryService.findAllTasks();
    }
}
