---
title: "LeetCode: Longest Substring Without Repeating Characters"
date: "2023-05-16"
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

<CodeTabs labels={['Python']}>

```python
def lengthOfLongestSubstring(s: str) -> int:
    """
    Calculates the length of the longest substring without repeating characters.

    Args:
        s (str): The input string.

    Returns:
        int: The length of the longest substring.

    Examples:
        >>> lengthOfLongestSubstring("abcabcbb")
        3
        >>> lengthOfLongestSubstring("bbbbb")
        1
        >>> lengthOfLongestSubstring("pwwkew")
        3
    """
    max_index = len(s) - 1
    start, end = 0, 0
    longest, substring = set(), set()
    while start <= max_index and end <= max_index:
        character = s[end]
        if character in substring:
            substring = set()
            start += 1
            end = start
        else:
            substring.add(character)
            end += 1
        longest = substring if len(substring) > len(longest) else longest
    return len(longest)
```

</CodeTabs>
