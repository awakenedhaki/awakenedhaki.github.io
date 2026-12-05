---
title: "DataLemur: Pharmacy Analytics"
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

Opening paragraph: what this post answers, and for whom.

## Solution #1

### Part 1

<CodeTabs labels={['SQL']}>

```sql
SELECT drug, total_sales - cogs AS total_profit
FROM pharmacy_sales
ORDER BY total_profit DESC
LIMIT 3
```

</CodeTabs>

### Part 2

<CodeTabs labels={['SQL']}>

```sql
WITH total_sales AS (
  SELECT manufacturer, drug, total_sales - cogs AS total_loss
  FROM pharmacy_sales
)
SELECT manufacturer, COUNT(drug) AS drug_count, ABS(SUM(total_loss)) AS total_loss
FROM total_sales
WHERE total_loss <= 0
GROUP BY manufacturer
ORDER BY total_loss DESC
```

</CodeTabs>

### Part 3

<CodeTabs labels={['SQL']}>

```sql
WITH total_sales AS (
  SELECT manufacturer, ROUND(SUM(total_sales) / 1000000, 0) AS sale
  FROM pharmacy_sales
  GROUP BY manufacturer
  ORDER BY sale DESC
)
SELECT manufacturer, FORMAT('$%s million', sale) AS sale
FROM total_sales
```

</CodeTabs>