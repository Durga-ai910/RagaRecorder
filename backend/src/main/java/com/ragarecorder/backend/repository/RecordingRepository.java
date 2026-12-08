
package com.ragarecorder.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ragarecorder.backend.entity.Recording;

public interface RecordingRepository extends JpaRepository<Recording, Long> {

    List<Recording> findByUserId(Long userId);

}
