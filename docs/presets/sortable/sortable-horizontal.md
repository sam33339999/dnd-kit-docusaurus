---
id: sortable-horizontal
title: Horizontal Sorting
sidebar_label: 水平排序
---

# 水平排序

使用 `horizontalListSortingStrategy`：

```tsx
import {horizontalListSortingStrategy} from '@dnd-kit/sortable';

<SortableContext
  items={items}
  strategy={horizontalListSortingStrategy}
>
  {items.map(id => <SortableItem key={id} id={id} />)}
</SortableContext>
```

別忘了使用 `restrictToHorizontalAxis` 修飾器：

```tsx
import {restrictToHorizontalAxis} from '@dnd-kit/modifiers';

<DndContext modifiers={[restrictToHorizontalAxis]}>
```
