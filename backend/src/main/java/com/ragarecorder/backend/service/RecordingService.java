
package com.ragarecorder.backend.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.ragarecorder.backend.dto.RecordingResponse;
import com.ragarecorder.backend.entity.Recording;
import com.ragarecorder.backend.entity.User;
import com.ragarecorder.backend.repository.RecordingRepository;
import com.ragarecorder.backend.repository.UserRepository;

@Service
public class RecordingService {

    private final RecordingRepository recordingRepository;
    private final UserRepository userRepository;

    public RecordingService(
            RecordingRepository recordingRepository,
            UserRepository userRepository) {

        this.recordingRepository = recordingRepository;
        this.userRepository = userRepository;
    }

    public RecordingResponse saveRecording(
            Long userId,
            String title,
            Integer duration,
            MultipartFile audioFile) throws IOException {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                    new RuntimeException("User not found"));

        Recording recording = new Recording();

        recording.setTitle(title);
        recording.setRecordedAt(LocalDateTime.now());
        recording.setDuration(duration);
        recording.setAudioData(audioFile.getBytes());
        recording.setContentType(
                audioFile.getContentType() != null
                        ? audioFile.getContentType()
                        : "application/octet-stream"
        );
        recording.setUser(user);

        Recording savedRecording =
                recordingRepository.save(recording);

        return new RecordingResponse(
                savedRecording.getId(),
                savedRecording.getTitle(),
                savedRecording.getRecordedAt(),
                savedRecording.getDuration()
        );
    }

    public List<RecordingResponse> getUserRecordings(Long userId) {

        if (!userRepository.existsById(userId)) {
            throw new RuntimeException("User not found");
        }

        return recordingRepository.findByUserId(userId)
                .stream()
                .map(recording -> new RecordingResponse(
                        recording.getId(),
                        recording.getTitle(),
                        recording.getRecordedAt(),
                        recording.getDuration()
                ))
                .toList();
    }

    public Recording getRecording(Long recordingId) {

        return recordingRepository.findById(recordingId)
                .orElseThrow(() ->
                    new RuntimeException("Recording not found"));
    }
}
