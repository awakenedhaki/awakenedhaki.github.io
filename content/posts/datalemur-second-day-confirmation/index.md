---
title: "DataLemur: Second Day Confirmation"
date: "2023-05-16"
theme: challenge
tags: [sql, datalemur, joins, dates]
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
SELECT user_id
FROM emails JOIN texts ON emails.email_id = texts.email_id
WHERE (
  signup_action = 'Confirmed' AND
  (EXTRACT(DAY FROM action_date) - EXTRACT(DAY FROM signup_date)) = 1
)
```

</CodeTabs>
