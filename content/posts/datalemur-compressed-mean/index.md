---
title: "DataLemur: Compressed Mean"
date: "2023-05-16"
theme: challenge
tags: [sql, datalemur, aggregation]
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
SELECT ROUND(SUM(item_count::DECIMAL * order_occurrences) / SUM(order_occurrences), 1) as mean
FROM items_per_order
```

</CodeTabs>
