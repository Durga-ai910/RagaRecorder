
package com.ragarecorder.backend.dto;

import java.time.LocalDateTime;

public class RecordingResponse {

    private Long id;
    private String title;
    private LocalDateTime recordedAt;
    private Integer duration;

    public RecordingResponse() {
    }

    public RecordingResponse(Long id, String title,
            LocalDateTime recordedAt, Integer duration) {
        this.id = id;
        this.title = title;
        this.recordedAt = recordedAt;
        this.duration = duration;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public LocalDateTime getRecordedAt() {
        return recordedAt;
    }

    public Integer getDuration() {
        return duration;
    }
}
