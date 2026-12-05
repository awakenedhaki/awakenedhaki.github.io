---
title: "Rosalind: Rabbits and Recurrence Relations"
date: "2023-05-16"
theme: challenge
tags: [python, rosalind, bioinformatics, population-models, recursion]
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
from functools import lru_cache

@lru_cache
def model_population_growth(n: int, k: int, pop: int = 1) -> int:
    """
    Calculates the rabbit population after `n` months using the Fibonacci sequence.

    Args:
        n (int): The number of months.
        k (int): The number of offspring per rabbit pair.
        pop (int, optional): The initial population. Defaults to 1.

    Returns:
        int: The rabbit population after `n` months.

    Examples:
        >>> rabbit_population = rabbitPop(5, 3)
        >>> print(rabbit_population)
        19
    """
    if n == 1 or n == 2:
        return pop
    return rabbitPop(n - 1, k) + (rabbitPop(n - 2, k) * k)
```

</CodeTabs>
