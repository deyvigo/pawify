package com.example.pawify.controller;

import com.example.pawify.service.assistant.CatalogAssistantService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/assistant")
@RequiredArgsConstructor
public class CatalogAssistantController {
    private final CatalogAssistantService assistant;

    @PostMapping("/recommendations")
    public CatalogAssistantService.Reply recommend(@Valid @RequestBody RecommendationRequest request) {
        return assistant.recommend(request.message());
    }

    public record RecommendationRequest(@NotBlank @Size(max = 240) String message) {}
}
