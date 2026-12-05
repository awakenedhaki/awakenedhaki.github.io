---
title: "DataLemur: Patient Support Analysis"
date: "2023-05-16"
theme: tutorial
tags: [sql, datalemur, ctes, aggregation]
description: 
published: false
---

<script>
  import CodeTabs from '$lib/components/CodeTabs.svelte';
  import Callout from '$lib/components/Callout.svelte';
  import Figure from '$lib/components/Figure.svelte';
</script>

## Solution #1

<CodeTabs labels={['SQL']}>

```sql
WITH call_counts AS (
  SELECT policy_holder_id, COUNT(case_id) AS count
  FROM callers
  GROUP BY policy_holder_id
)
SELECT COUNT(*) AS member_count
FROM call_counts
WHERE count >= 3
```

</CodeTabs>
