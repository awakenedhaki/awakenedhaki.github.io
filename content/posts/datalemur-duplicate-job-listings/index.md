---
title: "DataLemur: Duplicate Job Listings"
date: "2023-05-16"
theme: challenge
tags: [sql, datalemur, subqueries, aggregation]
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
SELECT COUNT(*) AS co_w_duplicate_jobs
FROM (
  SELECT company_id
  FROM job_listings
  GROUP BY company_id, title, description
  HAVING COUNT(*) > 1
) AS companies_with_duplicate_jobs
```

</CodeTabs>
