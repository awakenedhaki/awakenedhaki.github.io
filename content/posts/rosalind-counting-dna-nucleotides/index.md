---
title: "Rosalind: Counting DNA Nucleotides"
date: "2023-05-16"
theme: challenge
tags: [python, rosalind, bioinformatics, dna, strings]
description:
published: true 
---

<script>
  import CodeTabs from '$lib/components/CodeTabs.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import Figure from '$lib/components/Figure.svelte';
</script>

## Solution #1

<CodeTabs labels={['Python']}>

```python
def count_nucleotides(dna):
    return (dna.count("A"), 
			dna.count("C"), 
			dna.count("G"), 
			dna.count("T")) 
```

</CodeTabs>

## Solution #2

<CodeTabs labels={['Python']}>

```python
from collections import Counter

def count_nucleotides(dna):
    counts = Counter(dna)
    return (counts["A"], counts["C"], counts["G"], counts["T"])

```

</CodeTabs>

## Solution #3

<CodeTabs labels={['Python']}>

```python
def count_nucleotides(dna):
    a, c, g, t = 0, 0, 0, 0
    for nt in dna:
        if nt == "A":
            a += 1
        elif nt == "C":
            c += 1
        elif nt == "G":
            g += 1
        elif nt == "T":
            t += 1
    return (a, c, g, t)
```

</CodeTabs>

## Solution #4

<CodeTabs labels={['Python']}>

```python
def count_nucleotides(dna):
    index = 0
    counts = {}
    while index < len(dna):
        counts[dna[index]] = counts.get(dna, 0) + 1
        index += 1
    return (counts["A"], counts["C"], counts["G"], counts["T"])
```

</CodeTabs>