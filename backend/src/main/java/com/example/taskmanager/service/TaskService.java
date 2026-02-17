package com.example.taskmanager.service;

import com.example.taskmanager.entity.Task;
import java.util.List;

public interface TaskService {
    List<Task> getAll();
    Task create(Task task);
    Task update(Integer id, Task task);
    void delete(Integer id);
}