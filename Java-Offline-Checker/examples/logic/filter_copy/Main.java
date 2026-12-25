import java.util.ArrayList;
import java.util.List;

public class Main {
    public static List<Integer> passingScores(List<Integer> scores, int minimum) {
        List<Integer> result = new ArrayList<>();
        for (int score : scores) {
            if (score >= minimum) {
                result.add(score);
            }
        }
        return result;
    }

    public static void main(String[] args) {
        List<Integer> scores = List.of(49, 50, 92, 50);
        System.out.println(passingScores(scores, 50));
        System.out.println(passingScores(scores, 100));
        System.out.println(scores);
    }
}
