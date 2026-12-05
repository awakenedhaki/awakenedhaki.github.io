---
title: "Rosalind: Translating RNA into Protein"
date: "2023-05-16"
theme: challenge
tags: [python, rosalind, bioinformatics, rna, protein]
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
def codons(sequence: str) -> Generator[str, None, None]:
    for i in range(0, len(sequence), 3):
        yield sequence[i:i + 3]


def translate(rna: str) -> str:
    for codon in codons(rna):
        yield CODONS[codon]
```

</CodeTabs>
