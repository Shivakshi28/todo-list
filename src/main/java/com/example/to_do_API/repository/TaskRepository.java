package com.example.to_do_API.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.to_do_API.model.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {}
