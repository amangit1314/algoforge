package trees.binarySearchTree;

// Median with two Morris traversals. Restore every temporary thread before returning.
public class Problem_15 {
    static class Node {
        int data;
        Node left, right;
        Node(int value) { data = value; }
    }
    static double findMedian(Node root) {
        if (root == null) throw new IllegalArgumentException("Empty tree");
        int total = 0;
        long sum = 0;
        for (int pass = 0; pass < 2; pass++) {
            Node current = root;
            int i = 0;
            while (current != null) {
                if (current.left != null) {
                    Node prev = current.left;
                    while (prev.right != null && prev.right != current) prev = prev.right;
                    if (prev.right == null) {
                        prev.right = current;
                        current = current.left;
                        continue;
                    }
                    prev.right = null;
                }
                if (pass == 1) {
                    if (i == (total-1)/2) sum += current.data;
                    if (i == total/2) sum += current.data;
                }
                i++;
                current = current.right;
            }
            total = i;
        }
        return sum / 2.0;
    }
    public static void main(String[] args) {
        Node root = new Node(5);
        root.left = new Node(2);
        System.out.println(findMedian(root));
    }
}
