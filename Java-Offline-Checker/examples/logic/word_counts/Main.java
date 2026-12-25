import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;

public class Main {
    public static Map<String, Integer> countWords(String[] words) {
        Map<String, Integer> counts = new LinkedHashMap<>();
        for (String word : words) {
            String key = word.trim().toLowerCase(Locale.ROOT);
            if (!key.isEmpty()) {
                counts.put(key, counts.getOrDefault(key, 0) + 1);
            }
        }
        return counts;
    }

    public static void main(String[] args) {
        String[] words = {" Pear ", "APPLE", "pear", " ", "Apple", "kiwi"};
        System.out.println(countWords(words));
        System.out.println(countWords(new String[0]));
    }
}
