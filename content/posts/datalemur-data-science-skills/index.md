---
title: "DataLemur: Data Science Skills"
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

## Solution $1

<CodeTabs labels={['SQL']}>

```sql
SELECT DISTINCT candidate_id
FROM candidates
WHERE candidates.skill IN ('Python', 'Tableau', 'PostgreSQL')
GROUP BY candidate_id
HAVING COUNT(*) = 3
ORDER BY candidate_id ASC
```

</CodeTabs>
