---
title: "Rosalind: Transcribing DNA into RNA"
date: "2023-05-16"
theme: challenge 
tags: [python, rosalind, bioinformatics, dna, rna, strings]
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
COMPLEMENTARY = {"A": "T", "C": "G", "G": "C", "T": "A"}

def reverse_complement(dna):
    revc = str.maketrans(COMPLEMENTARY)
    return dna[::-1].translate(revc)
```

</CodeTabs>

## Solution #2

<CodeTabs labels={['Python']}>

```python
COMPLEMENTARY = {"A": "T", "C": "G", "G": "C", "T": "A"}

def reverse_complement(dna):
    def _reverse_complement(dna):
        for nt in reversed(dna):
            yield COMPLEMENTARY[nt]
    return "".join(_reverse_complement(dna))
```

</CodeTabs>
