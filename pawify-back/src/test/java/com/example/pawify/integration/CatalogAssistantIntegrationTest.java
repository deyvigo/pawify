package com.example.pawify.integration;

import com.example.pawify.model.AdminEntity;
import com.example.pawify.model.BrandEntity;
import com.example.pawify.model.CategoryEntity;
import com.example.pawify.model.RoleEnum;
import com.example.pawify.model.SubCategoryEntity;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.ResultActions;

import java.math.BigDecimal;

import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class CatalogAssistantIntegrationTest extends BaseIntegrationTest {
    private String token;
    private AdminEntity admin;
    private BrandEntity brand;
    private CategoryEntity category;
    private SubCategoryEntity subCategory;

    @BeforeEach
    void setUp() {
        createAndSaveBuyer("assistantbuyer", "password123", "Ana", "Buyer", "assistant@test.com", "55555555");
        token = generateToken("assistantbuyer", RoleEnum.BUYER);
        admin = createAndSaveAdmin("assistantadmin", "password123", "Admin", "Catalog", "66666666");
        brand = createAndSaveBrand("Pawify");
        category = createAndSaveCategory("Alimentación");
        subCategory = createAndSaveSubCategory("Croquetas", category);
    }

    @Test
    void recommendsOnlyActiveProductsWithStockThatMatchAllRequirements() throws Exception {
        addProduct("Fórmula Puppy", 8, true);
        addProduct("Croquetas para perro adulto", 8, true);
        addProduct("Croquetas para cachorros agotadas", 0, true);
        addProduct("Croquetas para cachorro inactivas", 10, false);

        ask("¡Hola! ¿Tienen aliménto para CACHORRO?")
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products.length()").value(1))
            .andExpect(jsonPath("$.products[0].name").value("Fórmula Puppy"))
            .andExpect(jsonPath("$.categories").isEmpty());
    }

    @Test
    void toleratesExtraWordsWithoutDroppingLifeStage() throws Exception {
        addProduct("Fórmula Puppy", 8, true);
        addProduct("Croquetas para perro adulto", 8, true);

        ask("¿Podrías ayudarme a encontrar algún alimento suave para mi cachorro recién adoptado?")
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products.length()").value(1))
            .andExpect(jsonPath("$.products[0].name").value("Fórmula Puppy"))
            .andExpect(jsonPath("$.message").value(containsString("detalles adicionales")));
    }

    @Test
    void preservesExplicitRestrictions() throws Exception {
        addProduct("Croquetas para cachorro", 8, true);

        ask("alimento para cachorro sin pollo")
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products").isEmpty())
            .andExpect(jsonPath("$.categories[0]").value(category.getName()));
    }

    @Test
    void suggestsCategoriesWhenMatchesAreSoldOut() throws Exception {
        addProduct("Croquetas para cachorro", 0, true);

        ask("alimento para cachorro")
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products").isEmpty())
            .andExpect(jsonPath("$.message").value(containsString("agotados")))
            .andExpect(jsonPath("$.categories[0]").value(category.getName()));
    }

    @Test
    void suggestsCategoriesWhenNoProductMatches() throws Exception {
        addProduct("Croquetas para perro adulto", 8, true);

        ask("alimento para cachorro")
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.products").isEmpty())
            .andExpect(jsonPath("$.message").value(containsString("No encontré")))
            .andExpect(jsonPath("$.categories[0]").value(category.getName()));
    }

    @Test
    void rejectsBlankMessages() throws Exception {
        ask("   ").andExpect(status().isBadRequest());
    }

    private void addProduct(String name, int stock, boolean active) {
        var product = createAndSaveProduct(name, BigDecimal.TEN, stock, admin, brand, category, subCategory);
        if (!active) {
            product.setActive(false);
            productRepository.save(product);
        }
    }

    private ResultActions ask(String message) throws Exception {
        return mockMvc.perform(post("/assistant/recommendations")
            .header("Authorization", "Bearer " + token)
            .contentType(MediaType.APPLICATION_JSON)
            .content("{\"message\":\"" + message + "\"}"));
    }
}
