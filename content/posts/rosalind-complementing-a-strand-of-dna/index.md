---
title: "Rosalind: Complementing a Strand of DNA"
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
def transcribe(dna):
    for nt in dna:
        if nt == "T":
            yield "U"
        else:
            yield nt
    return "".join(_transcribe(dna))
```

</CodeTabs>

## Solution #2

<CodeTabs labels={['Python']}>

```python
def transcribe(dna):
    return dna.replace("T", "U")
```

</CodeTabs>

## Solution #3

<CodeTabs labels={['Python']}>

```python
def transcribe(dna):
    transcriber = str.maketrans("T", "U")
    return dna.translate(transcriber)
```

</CodeTabs>