---
title: "DataLemur: Unfinished Parts"
date: "2026-05-16"
theme: challenge
tags: []
description: 
published: true
---

<script>
  import CodeTabs from '$lib/components/CodeTabs.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import Figure from '$lib/components/Figure.svelte';
</script>

## Solution #1

<CodeTabs labels={['SQL']}>

```sql
SELECT DISTINCT part
FROM parts_assembly
WHERE finish_date IS NULL
```

</CodeTabs>
