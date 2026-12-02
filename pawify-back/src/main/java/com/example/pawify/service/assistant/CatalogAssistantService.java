package com.example.pawify.service.assistant;

import com.example.pawify.dto.out.product.ProductResponseSimpleDTO;
import com.example.pawify.mapper.ProductMapper;
import com.example.pawify.model.CategoryEntity;
import com.example.pawify.model.ProductEntity;
import com.example.pawify.repository.CategoryRepository;
import com.example.pawify.repository.ProductRepository;
import com.example.pawify.specifications.ProductSpecification;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CatalogAssistantService {
    private final CatalogQueryInterpreter interpreter;
    private final ProductRepository products;
    private final CategoryRepository categories;
    private final ProductMapper mapper;

    @Transactional(readOnly = true)
    public Reply recommend(String message) {
        var query = interpreter.interpret(message);
        if (query.complete().isEmpty()) {
            return fallback("Cuéntame qué necesita tu mascota. También puedes explorar estas categorías.");
        }

        Specification<ProductEntity> matches = activeMatches(query.complete());
        List<ProductResponseSimpleDTO> available = availableProducts(matches);
        if (!available.isEmpty()) {
            return new Reply("Encontré estos productos disponibles para tu consulta.", available, List.of());
        }

        boolean soldOut = products.exists(matches);
        if (!soldOut && !query.core().isEmpty()) {
            Specification<ProductEntity> broadMatches = activeMatches(query.core());
            available = availableProducts(broadMatches);
            if (!available.isEmpty()) {
                return new Reply(
                    "Encontré estas opciones relacionadas. Revisa si cumplen los detalles adicionales de tu consulta.",
                    available, List.of()
                );
            }
            soldOut = products.exists(broadMatches);
        }

        if (soldOut) {
            return fallback("Encontré productos relacionados, pero están agotados. Puedes explorar estas categorías.");
        }
        return fallback("No encontré productos relacionados con tu consulta. Puedes explorar estas categorías.");
    }

    private Specification<ProductEntity> activeMatches(List<List<String>> terms) {
        return ProductSpecification.isActive().and(ProductSpecification.matchesCatalogTerms(terms));
    }

    private List<ProductResponseSimpleDTO> availableProducts(Specification<ProductEntity> matches) {
        return products.findBy(
            matches.and(ProductSpecification.hasStock()),
            query -> query.sortBy(Sort.by(Sort.Order.desc("soldCount"), Sort.Order.asc("id")))
                .limit(5).all()
        ).stream().map(mapper::toResponseDTO).toList();
    }

    private Reply fallback(String message) {
        List<String> names = categories.findByOrderByNameAsc().stream()
            .limit(5)
            .map(CategoryEntity::getName)
            .toList();
        if (names.isEmpty()) {
            message = "Por ahora no tengo recomendaciones ni categorías disponibles en el catálogo.";
        }
        return new Reply(message, List.of(), names);
    }

    public record Reply(String message, List<ProductResponseSimpleDTO> products, List<String> categories) {}
}
