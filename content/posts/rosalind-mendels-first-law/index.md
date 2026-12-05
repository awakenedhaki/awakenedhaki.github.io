---
title: "Rosalind: Mendel's First Law"
date: "2023-05-16"
theme: challenge
tags: [python, rosalind, bioinformatics, genetics, probability]
description: 
published: false
---

<script>
  import CodeTabs from '$lib/components/CodeTabs.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import Figure from '$lib/components/Figure.svelte';
</script>

## Solution #1

<CodeTabs labels={['Python']}>

```python
from itertools import combinations

PROBABILITIES = {
    ('AA', 'AA'): 1.00,
    ('AA', 'Aa'): 1.00,
    ('AA', 'aa'): 1.00,
    ('Aa', 'Aa'): 0.75,
    ('Aa', 'aa'): 0.50,
    ('aa', 'aa'): 0.00
}

def mendel_inheritance(k, m, n) -> float:
    pool = ['AA'] * k + ['Aa'] * m + ['aa'] * n
    matings = tuple(combinations(pool, 2))
    total_probability = sum(PROBABILITIES[mating] for mating in matings)
    average_probability = total_probability / len(matings)
    return round(average_probability, 5)
```

</CodeTabs>
