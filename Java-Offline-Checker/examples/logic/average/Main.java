public class Main {
    public static double average(int[] scores) {
        if (scores.length == 0) {
            throw new IllegalArgumentException("At least one score is required");
        }
        long total = 0;
        for (int score : scores) {
            total += score;
        }
        return (double) total / scores.length;
    }

    public static void main(String[] args) {
        System.out.println(average(new int[]{75, 80}));
        System.out.println(average(new int[]{1500000000, 1500000000}));
        try {
            System.out.println(average(new int[0]));
        } catch (IllegalArgumentException ex) {
            System.out.println(ex.getMessage());
        }
    }
}
