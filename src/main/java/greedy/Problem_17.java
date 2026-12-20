package greedy;

// max the sum of arr[i]*i

public class Problem_17{
    static int maxSumOfArrI(int[] arr, int n) {
        java.util.Arrays.sort(arr, 0, n);
        int sum = 0;
        for (int i = 0; i < n; i++) sum += i * arr[i];
        return sum;
    }
    public static void main(String[] args) {
        System.out.println(maxSumOfArrI(new int[]{3, 1, 2}, 3));
    }
}
