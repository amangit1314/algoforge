package trees.binaryTree;

//class containing left & right child of current node & key value
class ExampleNode {
	int key;
	ExampleNode left, right;

	public ExampleNode(int item) {
		key = item;
		left = right = null;
	}
}

// A java program to introduce Binary Tree
public class Tree {

	// Root node of binary tree
	ExampleNode root;

	// Constructors
	Tree(int key) {
		root = new ExampleNode(key);
	}

	Tree() {
		root = null;
	}

	public static void main(String[] args) {
		Tree t = new Tree();
		// create root
		t.root = new ExampleNode(1);

		/*
		 * following is the tree after above statement
		 *     1
		 *    / \
		 * null null
		 */

		t.root.left = new ExampleNode(2);
		t.root.right = new ExampleNode(3);
		/*
		 * 2 & 3 become left & right children of 1
		 *         1
		 *       /   \
		 *      /     \
		 *     /       \
		 *    2          3
		 *   / \        / \
		 * null null null null
		 */
		t.root.left.left = new ExampleNode(4);
		t.root.right.right = new ExampleNode(5);
		t.root.right.left = new ExampleNode(6);
		t.root.left.right = new ExampleNode(7);

	}
}
