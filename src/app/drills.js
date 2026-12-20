// The harness is kept outside the editable method. Each row is a separate test.
const array = (a) => 'new int[]{'+a+'}'
const display = a => '['+a.join(', ')+']'
function drill(title,task,hint,cost,type,args,body,tests){
  const signature='static '+type+' solve('+args+')'
  return {title,task,hint,cost,tests,starter:signature+' {\n    // Write your approach here\n    throw new UnsupportedOperationException();\n}',answer:signature+' {\n    '+body.join('\n    ')+'\n}',array:type==='int[]'}
}
const arrays=[[4,1,9,2],[],[3],[4,4,-2],[8,0,3,2,1]]
export const drills={
  1:drill('Reverse an array','Return the elements in reverse order. Modify the original array in place, including when it is empty.','Exchange the two outer values, then move both pointers inward.','O(n) time · O(1) space','int[]','int[] a',[
    'for (int l=0, r=a.length-1; l<r; l++, r--) {',
    '    int t=a[l]; a[l]=a[r]; a[r]=t;',
    '}','return a;'
  ],arrays.map(a=>[array(a),display([...a].reverse())])),
  2:drill('Minimum and maximum','Return [minimum, maximum] for a non-empty array of integers.','Start both bounds at the first value and update them during one scan.','O(n) time · O(1) space','int[]','int[] a',[
    'int min=a[0], max=a[0];','for (int x : a) {','    min=Math.min(min,x);','    max=Math.max(max,x);','}','return new int[]{min,max};'
  ],arrays.filter(a=>a.length).map(a=>[array(a),display([Math.min(...a),Math.max(...a)])])),
  3:drill('Kth smallest and largest','Return the kth smallest and kth largest values, counting duplicates. k starts at 1 and never exceeds the array length.','Sort once, then count from both ends.','O(n log n) sorting time · O(log n) stack for typical quicksort','int[]','int[] a, int k',[
    'Arrays.sort(a);','return new int[]{a[k-1], a[a.length-k]};'
  ],[['new int[]{9,2,4,1}, 2','[2, 4]'],['new int[]{3}, 1','[3, 3]'],['new int[]{2,2,3}, 3','[3, 2]']]),
  4:drill('Sort zeros ones and twos','Group 0s, 1s and 2s in ascending order in place. Do not use a library sort.','Count each value first. Write that many copies in increasing order.','O(n) time · O(1) space','int[]','int[] a',[
    'int[] count=new int[3];','for (int x : a) count[x]++;','int i=0;','for (int x=0; x<3; x++)','    while (count[x]-- > 0) a[i++]=x;','return a;'
  ],[[2,0,1,2,0],[],[1],[2,2,0]].map(a=>[array(a),display([...a].sort())])),
  47:drill('Reverse a string','Reverse a string of ASCII characters. Preserve spaces and punctuation.','Start at the last character and work back to index zero.','O(n) time · O(n) space','String','String s',['return new StringBuilder(s).reverse().toString();'],[['"forge"','egrof'],['"A B"','B A'],['"!"','!']]),
  48:drill('Palindrome check','Return true if the string reads the same in both directions. Compare characters exactly.','Stop as soon as a pair differs.','O(n) time · O(1) space','boolean','String s',['for (int i=0,j=s.length()-1; i<j; i++,j--)','    if (s.charAt(i)!=s.charAt(j)) return false;','return true;'],[['"level"','true'],['"Aa"','false'],['""','true'],['"abca"','false']]),
  439:drill('Count set bits','Count the ones in the binary representation of a non-negative integer.','Subtracting 1 flips the lowest set bit and every bit below it. AND clears just that set bit.','O(number of set bits) time · O(1) space','int','int n',['int count=0;','while (n!=0) { n &= n-1; count++; }','return count;'],[['13','3'],['0','0'],['1024','1'],['255','8']])
}
export function program(d,code,submit){
  if(!d) return code
  const calls=d.tests.slice(0,submit?undefined:1).map(([input])=>{
    const call='solve('+input+')'
    return 'System.out.println('+(d.array?'Arrays.toString('+call+')':call)+');'
  })
  return 'import java.util.*;\npublic class Main {\n'+code+'\npublic static void main(String[] args){\n'+calls.join('\n')+'\n}}'
}
