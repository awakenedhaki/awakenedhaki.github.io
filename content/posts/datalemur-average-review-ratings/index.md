---
title: "DataLemur: Average Review Ratings"
date: "2023-05-16"
theme: challenge
tags: [sql, datalemur, aggregation, dates]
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
SELECT EXTRACT(MONTH FROM submit_date) AS mth, product_id, ROUND(AVG(stars), 2) AS avg_stars
FROM reviews
GROUP BY product_id, mth
ORDER BY mth, product_id ASC
```

</CodeTabs>
