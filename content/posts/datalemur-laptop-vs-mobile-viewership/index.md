---
title: "DataLemur: Laptop vs. Mobile Viewership"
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
SELECT 
  (SELECT COUNT(*) 
   FROM viewership 
   WHERE device_type = 'laptop') AS laptop_views,
  (SELECT COUNT(*) 
   FROM viewership 
   WHERE device_type IN ('tablet', 'phone')) AS mobile_views
```

</CodeTabs>
