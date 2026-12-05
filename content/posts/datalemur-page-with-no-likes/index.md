---
title: "DataLemur: Page With No Likes"
date: "2023-05-16"
theme: challenge
tags: [sql, datalemur, subqueries]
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
SELECT page_id
FROM pages
WHERE page_id NOT IN (
  SELECT DISTINCT page_id
  FROM page_likes
)
ORDER BY page_id ASC
```

</CodeTabs>
