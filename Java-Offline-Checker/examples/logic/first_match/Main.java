public class Main {
    public static int firstIndex(int[] values, int target) {
        for (int i = 0; i < values.length; i++) {
            if (values[i] == target) {
                return i;
            }
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] scores = {90, 75, 90, 60};
        System.out.println(firstIndex(scores, 90));
        System.out.println(firstIndex(scores, 60));
        System.out.println(firstIndex(scores, 80));
        System.out.println(firstIndex(new int[0], 90));
    }
}
