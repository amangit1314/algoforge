package linkedList;
// Problem Title => Find Middle of Linked list
public class Problem_14 {
    node head = null;
    // node a, b;
    static class node {
        int val;
        node next;

        public node(int val) {
            this.val = val;
        }
    }

    public node middleNode(node head) {
        node slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        return slow;
    }

    // Utility function to print the linked linkedList.list
    void printList(node headref) {
        while (headref != null) {
            System.out.print(headref.val + " ");
            headref = headref.next;
        }
    }

    public static void main(String[] args) {
        Problem_14 li = new Problem_14();
        li.head = new node(1);
        li.head.next = new node(2);
        li.head.next.next = new node(3);
        li.head.next.next.next = new node(4);
        li.head.next.next.next.next = new node(5);
        li.head.next.next.next.next.next = new node(6);
        li.head.next.next.next.next.next.next = new node(7);
        li.head.next.next.next.next.next.next.next = new node(8);
        li.head.next.next.next.next.next.next.next.next = new node(9);
        li.head.next.next.next.next.next.next.next.next.next = new node(10);
      
        System.out.println(li.middleNode(li.head).val);  
    }
}