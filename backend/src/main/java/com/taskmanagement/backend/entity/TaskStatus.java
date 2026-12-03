package com.taskmanagement.backend.entity;

import com.fasterxml.jackson.annotation.JsonValue;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.util.Arrays;

/** タスクの状態(ボードの列)。DBとJSONでは小文字の {@link #value()} を使う。 */
public enum TaskStatus {
    TODO("todo"),
    IN_PROGRESS("in_progress"),
    DONE("done");

    private final String value;

    TaskStatus(String value) {
        this.value = value;
    }

    @JsonValue
    public String value() {
        return value;
    }

    @Converter(autoApply = true)
    public static class DbConverter implements AttributeConverter<TaskStatus, String> {

        @Override
        public String convertToDatabaseColumn(TaskStatus attribute) {
            return attribute == null ? null : attribute.value;
        }

        @Override
        public TaskStatus convertToEntityAttribute(String dbValue) {
            if (dbValue == null) {
                return null;
            }
            return Arrays.stream(values())
                    .filter(candidate -> candidate.value.equals(dbValue))
                    .findFirst()
                    .orElseThrow(() -> new IllegalArgumentException("Unknown TaskStatus: " + dbValue));
        }
    }
}
