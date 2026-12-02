package com.example.pawify.service.assistant;

import org.springframework.stereotype.Component;

import java.text.Normalizer;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Stream;

@Component
class RulesBasedCatalogQueryInterpreter implements CatalogQueryInterpreter {
    private static final Set<String> FILLER_WORDS = Set.of(
        "hola", "por", "favor", "busco", "buscando", "estoy", "quiero", "necesito", "quisiera",
        "recomienda", "recomiendame", "recomiendas", "sugiere", "sugiereme", "sugerencias",
        "comprar", "tienen", "tienes", "hay", "puedes", "algo", "producto", "productos",
        "para", "de", "del", "en", "con", "un", "una", "unos", "unas", "el", "la", "los",
        "las", "mi", "mis", "mascota", "mascotas", "me", "que", "cual", "y",
        "podrias", "podrian", "pueden", "mostrar", "mostrarme", "ayudar", "ayudarme",
        "encontrar", "ver", "opcion", "opciones", "gracias"
    );

    private static final List<List<String>> PRODUCT_TERMS = List.of(
        List.of("alimento", "alimentos", "comida", "croqueta", "croquetas", "pienso"),
        List.of("juguete", "juguetes"),
        List.of("cama", "camas"),
        List.of("correa", "correas"),
        List.of("collar", "collares"),
        List.of("jabon", "champu", "shampoo"),
        List.of("mordedor", "mordedores"),
        List.of("rascador", "rascadores"),
        List.of("arnes", "arneses"),
        List.of("arena")
    );

    private static final List<List<String>> PET_TERMS = List.of(
        List.of("cachorro", "cachorros", "puppy"),
        List.of("perro", "perros", "canino", "caninos"),
        List.of("gato", "gatos", "felino", "felinos"),
        List.of("gatito", "gatitos", "kitten"),
        List.of("adulto", "adulta", "adultos", "adultas", "adult"),
        List.of("conejo", "conejos"),
        List.of("hamster", "hamsters"),
        List.of("ave", "aves", "pajaro", "pajaros"),
        List.of("pez", "peces"),
        List.of("tortuga", "tortugas"),
        List.of("senior", "mayor")
    );

    private static final Set<String> RESTRICTION_WORDS = Set.of(
        "sin", "excepto", "evitar", "alergia", "alergias", "alergico", "alergica",
        "intolerancia", "intolerante"
    );

    @Override
    public CatalogQuery interpret(String message) {
        List<String> words = Arrays.stream(normalize(message).split(" "))
            .filter(word -> !word.isBlank() && !FILLER_WORDS.contains(word))
            .toList();
        List<List<String>> productTerms = matchedGroups(PRODUCT_TERMS, words);
        List<List<String>> coreTerms = Stream.concat(
            productTerms.stream(), matchedGroups(PET_TERMS, words).stream()
        ).toList();
        List<List<String>> completeTerms = Stream.concat(
            coreTerms.stream(),
            words.stream().filter(word -> coreTerms.stream().noneMatch(group -> group.contains(word)))
                .distinct().map(List::of)
        ).toList();
        boolean canBroaden = !productTerms.isEmpty()
            && words.stream().noneMatch(RESTRICTION_WORDS::contains)
            && completeTerms.size() > coreTerms.size();
        return new CatalogQuery(completeTerms, canBroaden ? coreTerms : List.of());
    }

    private List<List<String>> matchedGroups(List<List<String>> groups, List<String> words) {
        return groups.stream().filter(group -> group.stream().anyMatch(words::contains)).toList();
    }

    private String normalize(String text) {
        return Normalizer.normalize(text.toLowerCase(Locale.ROOT), Normalizer.Form.NFD)
            .replaceAll("\\p{M}", "")
            .replaceAll("[^a-z0-9]+", " ")
            .trim();
    }
}
