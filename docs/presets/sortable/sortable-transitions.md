---
id: sortable-transitions
title: Sortable Transitions
sidebar_label: 過渡效果
---

# Sortable 過渡效果

## CSS 過渡效果

使用 `useSortable` 提供的 `transition` prop：

```tsx
const {transition, transform} = useSortable({id});

const style = {
  transform: CSS.Transform.toString(transform),
  transition,
};
```

## 自訂過渡效果

```tsx
const style = {
  transform: CSS.Transform.toString(transform),
  transition: transform ? 'transform 200ms ease' : undefined,
};
```
