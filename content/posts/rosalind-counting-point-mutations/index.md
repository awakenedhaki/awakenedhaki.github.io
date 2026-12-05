---
title: "Rosalind: Counting Point Mutations"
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
def hamming_distance(seq1, seq2):
    return sum(i != j for i, j in zip(seq1, seq2))
```

</CodeTabs>

## Solution #2

<CodeTabs labels={['Python']}>

```python
def hamming_distance(seq1, seq2):
    return sum(seq1[i] != seq2[i] for i, _ in enumerate(seq1))
```

</CodeTabs>

## Solution #3

<CodeTabs labels={['Python']}>

```python
def hamming_distance(seq1, seq2):
    count = 0
    for i, _ in enumerate(seq1):
        if seq1[i] != seq2[i]:
            count += 1
    return count
```

</CodeTabs>
