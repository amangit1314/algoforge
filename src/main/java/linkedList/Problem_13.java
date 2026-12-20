package linkedList;
// Problem Title => Quick Sort For Linked lists.[Very Important]
public class Problem_13 {
    node head = null;
    // node a, b;
    static class node {
        int val;
        node next;

        public node(int val) {
            this.val = val;
        }
    }

    node quickSort(node first) {
        sort(first, null);
        return first;
    }

    // The end sentinel is exclusive.
    private void sort(node first, node end) {
        if (first == end || first.next == end) return;
        node pivot = first;
        for (node n = first.next; n != end; n = n.next) {
            if (n.val < first.val) {
                pivot = pivot.next;
                int tmp = pivot.val;
                pivot.val = n.val;
                n.val = tmp;
            }
        }
        int tmp = first.val;
        first.val = pivot.val;
        pivot.val = tmp;
        sort(first, pivot);
        sort(pivot.next, end);
    }

    void printList(node headref)
    {
        while (headref != null) {
            System.out.print(headref.val + " ");
            headref = headref.next;
        }
    }

    public static void main(String[] args)
    {

        Problem_13 li = new Problem_13();
        li.head = new node(30);
        li.head.next = new node(3);
        li.head.next.next = new node(4);
        li.head.next.next.next = new node(20);
        li.head.next.next.next.next = new node(5);

        // Apply quicksort
        li.head = li.quickSort(li.head);
        System.out.print("\n Sorted Linked List is: \n");
        li.printList(li.head);
    }
}