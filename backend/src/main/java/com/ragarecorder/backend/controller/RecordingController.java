
package com.ragarecorder.backend.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.ragarecorder.backend.dto.RecordingResponse;
import com.ragarecorder.backend.entity.Recording;
import com.ragarecorder.backend.service.RecordingService;

@RestController
@RequestMapping("/api/recordings")
public class RecordingController {

    private final RecordingService recordingService;

    public RecordingController(RecordingService recordingService) {
        this.recordingService = recordingService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadRecording(
            @RequestParam Long userId,
            @RequestParam String title,
            @RequestParam Integer duration,
            @RequestParam MultipartFile audioFile) {

        try {
            RecordingResponse response =
                    recordingService.saveRecording(
                            userId,
                            title,
                            duration,
                            audioFile
                    );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body("Unable to save audio file");

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getUserRecordings(
            @RequestParam Long userId) {

        try {
            List<RecordingResponse> recordings =
                    recordingService.getUserRecordings(userId);

            return ResponseEntity.ok(recordings);

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    @GetMapping("/{id}/audio")
    public ResponseEntity<byte[]> getRecordingAudio(
            @PathVariable Long id) {

        try {
            Recording recording =
                    recordingService.getRecording(id);

            String contentType = recording.getContentType();

            MediaType mediaType = MediaType.parseMediaType(
                    contentType != null
                            ? contentType
                            : "application/octet-stream"
            );

            return ResponseEntity.ok()
                    .contentType(mediaType)
                    .header(
                            HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"recording\""
                    )
                    .body(recording.getAudioData());

        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
