package com.example.pawify.service.assistant;

import java.util.List;

public interface CatalogQueryInterpreter {
    CatalogQuery interpret(String message);

    // Every group in a search is required. Terms within a group are interchangeable.
    record CatalogQuery(List<List<String>> complete, List<List<String>> core) {}
}
