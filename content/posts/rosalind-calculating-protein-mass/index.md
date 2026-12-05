---
title: "Rosalind: Calculating Protein Mass"
date: "2023-05-16"
theme: challenge
tags: [python, rosalind, bioinformatics, protein]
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
def protein_mass(sequence: str) -> float:
    """
    Calculates the mass of a protein sequence.

    Args:
        sequence (str): The protein sequence.

    Returns:
        float: The mass of the protein.

    Examples:
        >>> protein_sequence = "SKADYEK"
        >>> mass = protein_mass(protein_sequence)
        >>> print(mass)
        821.392
    """
    mass = 0
    for amino_acid in sequence:
        mass += MONOISOTOPIC_MASS_TABLE[amino_acid]
    return mass

```

</CodeTabs>
