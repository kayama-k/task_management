package com.taskmanagement.backend.entity;

import com.fasterxml.jackson.annotation.JsonValue;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.util.Arrays;

/** タスクの優先度。DBとJSONでは小文字の {@link #value()} を使う。 */
public enum TaskPriority {
    HIGH("high"),
    MEDIUM("medium"),
    LOW("low");

    private final String value;

    TaskPriority(String value) {
        this.value = value;
    }

    @JsonValue
    public String value() {
        return value;
    }

    @Converter(autoApply = true)
    public static class DbConverter implements AttributeConverter<TaskPriority, String> {

        @Override
        public String convertToDatabaseColumn(TaskPriority attribute) {
            return attribute == null ? null : attribute.value;
        }

        @Override
        public TaskPriority convertToEntityAttribute(String dbValue) {
            if (dbValue == null) {
                return null;
            }
            return Arrays.stream(values())
                    .filter(candidate -> candidate.value.equals(dbValue))
                    .findFirst()
                    .orElseThrow(() -> new IllegalArgumentException("Unknown TaskPriority: " + dbValue));
        }
    }
}
