package com.example.pawify.specifications;

import com.example.pawify.model.BrandEntity;
import com.example.pawify.model.CategoryEntity;
import com.example.pawify.model.ProductEntity;
import com.example.pawify.model.SubCategoryEntity;
import jakarta.persistence.criteria.Join;
import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.List;

public class ProductSpecification {
    public static Specification<ProductEntity> nameContains(String search) {
        return ((root, query, cb) ->
            cb.like(cb.lower(root.get("name")), "%" + search.toLowerCase() + "%"));
    }

    public static Specification<ProductEntity> hasBrand(String brandName) {
        return ((root, query, cb) -> {
            Join<ProductEntity, BrandEntity> brand = root.join("brand");
            return cb.equal(
                cb.lower(brand.get("name")), brandName.toLowerCase()
            );
        });
    }

    public static Specification<ProductEntity> hasCategory(String categoryName) {
        return ((root, query, criteriaBuilder) -> {
            Join<ProductEntity, CategoryEntity> category = root.join("category");
            return criteriaBuilder.equal(
                category.get("name"), categoryName.toLowerCase()
            );
        });
    }

    public static Specification<ProductEntity> hasSubCategory(String subCategoryName) {
        return ((root, query, criteriaBuilder) -> {
            Join<ProductEntity, SubCategoryEntity> subCategory = root.join("subCategory");
            return criteriaBuilder.equal(
                subCategory.get("name"), subCategoryName.toLowerCase()
            );
        });
    }

    public static Specification<ProductEntity> priceBetween(BigDecimal min, BigDecimal max) {
        return ((root, query, cb) -> {
            if (min != null && max != null) return cb.between(root.get("price"), min, max);
            if (min != null) return cb.greaterThanOrEqualTo(root.get("price"), min);
            if (max != null) return cb.lessThanOrEqualTo(root.get("price"), max);
            return cb.conjunction();
        });
    }

    public static Specification<ProductEntity> isActive() {
        return ((root, query, cb) -> cb.isTrue(root.get("active")));
    }

    public static Specification<ProductEntity> hasStock() {
        return (root, query, cb) -> cb.gt(root.get("stock"), 0);
    }

    // Each group represents one requirement. Any synonym within that group can satisfy it.
    public static Specification<ProductEntity> matchesCatalogTerms(List<List<String>> groups) {
        return (root, query, cb) -> {
            Expression<String> text = cb.concat(" ", root.<String>get("name"));
            for (Expression<String> field : List.of(
                root.<String>get("description"),
                root.join("category").<String>get("name"),
                root.join("subCategory").<String>get("name"),
                root.join("brand").<String>get("name")
            )) {
                text = cb.concat(cb.concat(text, " "), cb.coalesce(field, ""));
            }
            String separators = ".,;:!?¡¿/()-_'\"+&[]\n\r\t";
            Expression<String> normalized = cb.function(
                "translate", String.class, cb.lower(cb.concat(text, " ")),
                cb.literal("áéíóúüñ" + separators),
                cb.literal("aeiouun" + " ".repeat(separators.length()))
            );
            return cb.and(groups.stream()
                .map(group -> cb.or(group.stream()
                    .map(term -> cb.like(normalized, "% " + term + " %"))
                    .toArray(Predicate[]::new)))
                .toArray(Predicate[]::new));
        };
    }
}
