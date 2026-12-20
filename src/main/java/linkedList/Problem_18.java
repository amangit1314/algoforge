package linkedList;
//  Problem Title - Deletion from a circular linked list

public class Problem_18 {

    node head = null;
    // node a, b;
    static class node {
        int val;
        node next;

        public node(int val) {
            this.val = val;
        }
    }

    static node deleteNode(node head, int key) {
        if (head == null) return null;
        node tail = head;
        while (tail.next != head) tail = tail.next;
        node prev = tail, curr = head;
        do {
            if (curr.val == key) {
                if (curr.next == curr) return null;
                prev.next = curr.next;
                return curr == head ? curr.next : head;
            }
            prev = curr;
            curr = curr.next;
        } while (curr != head);
        return head;
    }

    void printList(node head) {
        if (head == null) return;
        node current = head;
        do {
            System.out.print(current.val + " ");
            current = current.next;
        } while (current != head);
    }

    public static void main(String[] args) {
        Problem_18 li = new Problem_18();
        li.head = new node(1);
        li.head.next = new node(2);
        li.head.next.next = new node(3);
        li.head.next.next.next = new node(4);
        li.head.next.next.next.next = new node(5);
        li.head.next.next.next.next.next = li.head;
        li.head = deleteNode(li.head, 5);
        li.printList(li.head);
    }
}

//  Time - O(n)
//  Space - O(1)