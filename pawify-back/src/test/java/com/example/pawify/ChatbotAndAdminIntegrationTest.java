package com.example.pawify;

import com.example.pawify.controller.AuthController;
import com.example.pawify.controller.CatalogAssistantController;
import com.example.pawify.service.AuthService;
import com.example.pawify.service.assistant.CatalogAssistantService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@ExtendWith(MockitoExtension.class)
class ChatbotAndAdminIntegrationTest {

    @Mock
    private CatalogAssistantService assistantService;

    @Mock
    private AuthService authService;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        CatalogAssistantController assistantController = new CatalogAssistantController(assistantService);
        AuthController authController = new AuthController(authService);

        mockMvc = MockMvcBuilders.standaloneSetup(assistantController, authController).build();
    }

    @Test
    void deberiaResponderRecomendacionesDelChatbot() throws Exception {
        when(assistantService.recommend(anyString())).thenReturn(null);

        String body = """
            {
                "message": "Quiero juguetes resistentes para perro"
            }
            """;

        mockMvc.perform(post("/assistant/recommendations")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk());

        verify(assistantService).recommend("Quiero juguetes resistentes para perro");
    }

    @Test
    void deberiaRechazarMensajeVacioEnChatbot() throws Exception {
        String body = """
            {
                "message": ""
            }
            """;

        mockMvc.perform(post("/assistant/recommendations")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void deberiaRegistrarAdministradorCorrectamente() throws Exception {
        when(authService.registerAdmin(any())).thenReturn(null);

        String body = """
            {
                "username": "adminTest99",
                "password": "Password123!",
                "firstName": "Admin",
                "lastName": "Pawify",
                "dniNumber": "74859612"
            }
            """;

        mockMvc.perform(post("/auth/register/admin")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated());

        verify(authService).registerAdmin(any());
    }

    @Test
    void deberiaRechazarAdminConDniInvalido() throws Exception {
        String body = """
            {
                "username": "adminError99",
                "password": "Password123!",
                "firstName": "Admin",
                "lastName": "Error",
                "dniNumber": "1234"
            }
            """;

        mockMvc.perform(post("/auth/register/admin")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }
}