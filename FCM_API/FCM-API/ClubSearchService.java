package com.project.fcm.club_service.search;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.project.fcm.club_service.repositories.ClubRepository;
import com.project.fcm.club_service.utils.mappers.ClubMapper;

import java.util.stream.Collectors;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.UUID;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class ClubSearchService {
    private final ClubSearchRepository clubSearchRepository;
    private final ClubRepository clubRepository;

    public ClubSearchResponse indexClub(ClubSearchResponse club) {
        return clubSearchRepository.save(club);
    }

    public void deleteClub(UUID id) {
        clubSearchRepository.deleteById(id);
    }

    public List<ClubSearchResponse> searchClub(String keyword) {
        // sync DB -> ES
        if (clubSearchRepository.count() == 0) {
            List<ClubSearchResponse> item = clubRepository.findAll()
                    .stream()
                    .map(ClubMapper::toDocument)
                    .collect(Collectors.toList());
            clubSearchRepository.saveAll(item);
        }
        // search
        List<ClubSearchResponse> byName = clubSearchRepository.findByNameContainingIgnoreCase(keyword);
        List<ClubSearchResponse> byIntro = clubSearchRepository.findByIntroductionContainingIgnoreCase(keyword);

        // Merge, tránh trùng
        List<ClubSearchResponse> merged = new ArrayList<>();
        Set<UUID> seen = new HashSet<>();
        for (ClubSearchResponse club : byName)
            if (seen.add(club.getId()))
                merged.add(club);
        for (ClubSearchResponse club : byIntro)
            if (seen.add(club.getId()))
                merged.add(club);
        return merged;
    }

}
