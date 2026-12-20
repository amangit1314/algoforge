"""Import a local copy of AsishRaju/450-DSA/450DSA.json. Review links before publishing."""
import json, re, sys
from pathlib import Path
from collections import Counter
base = Path('src/main/java')
folders = ['arrays/babbarArrayProblems','matrix','strings','searchingSortingProblems','linkedList','trees/binaryTree','trees/binarySearchTree','greedy','backtracking','stack_and_queue','heap','graphs','trie','dp','bitManipulation']
back = 'Rat_In_A_Maze N_Queen Word_Break_PUB RemoveInvalidParenthesis Sudoku_Solver MColoringProblem Print_All_Palindrome_Partitions Subset_Sum Knight_Tour Tug_of_War Find_Shortest CombinationalSum Max_possible Print_All_Permutations Path_more_than_k Longest_Possible Print_All_paths Partition_of Find_the_Kth'.split()
rows=json.load(open(sys.argv[1],encoding='utf-8-sig'))['Sheet1']
assert len(rows)==448
topics=list(dict.fromkeys(q['Topic:'] for q in rows))
counts=Counter()
items=[]
for idx,q in enumerate(rows,1):
    topic=q['Topic:']
    counts[topic]+=1
    n=counts[topic]
    folder=folders[topics.index(topic)]
    if topic=='LinkedList' and n>=12: n-=1
    if topic=='Graph': n=max(1,n-1)
    def matches(f):
        if topic=='BackTracking':return f.stem.startswith(back[n-1])
        return re.match(r'^(?:\w*Problem_|BM_|P)0*'+str(n)+r'(?:$|_)',f.stem,re.I)
    files=[p for p in sorted((base/folder).glob('*.java')) if matches(p) and p.stat().st_size>330]
    title=' '.join(q['Problem: '].split())
    url=q['URL'].strip()
    if url.startswith('http://'):url='https://'+url[7:]
    items.append(dict(id=idx,title=title,topic=topic,url=url if url.startswith('https://') else '',file=str(files[0].relative_to(base)) if files else ''))
Path('content/babbar.json').write_text(json.dumps(items,ensure_ascii=False,indent=2)+'\n')
print(Counter(q['topic'] for q in items if not q['file']))
