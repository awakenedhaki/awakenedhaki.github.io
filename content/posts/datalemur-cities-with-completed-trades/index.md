---
title: "DataLemur: Cities With Completed Trades"
date: "2023-05-16"
theme: challenge
tags: [sql, datalemur, joins, aggregation]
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
SELECT city, COUNT(*) AS total_orders
FROM trades JOIN users ON trades.user_id = users.user_id
WHERE status = 'Completed'
GROUP BY city
ORDER BY total_orders DESC
LIMIT 3
```

</CodeTabs>
