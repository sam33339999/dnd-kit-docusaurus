---
id: sortable-context
title: SortableContext
sidebar_label: SortableContext
---

# SortableContext

`SortableContext` 透過 context 提供被 [useSortable](/docs/presets/sortable/usesortable) hook 消費的資訊。

## Props

### Items

它要求您傳遞一個已排序的唯一識別碼陣列，這些識別碼與在其中使用 `useSortable` hook 的元素相關聯。

```tsx
import React, {useState} from 'react';
import {DndContext} from '@dnd-kit/core';
import {SortableContext} from '@dnd-kit/sortable';

function App() {
  const [items] = useState([1, 2, 3]);

  return (
    <DndContext>
      <SortableContext items={items}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  );
}
```

:::info 資訊
重要的是，傳遞給 `SortableContext` 的 `items` prop 必須按照項目渲染的順序排序，否則您可能會看到意外的結果。
:::

### Strategy

`SortableContext` 元件還接受不同的[排序策略](/docs/presets/sortable#sorting-strategies)來為 `useSortable` hook 計算變換。內建策略包括：

- `rectSortingStrategy`：這是預設值，適用於大多數使用案例。此策略不支援虛擬化清單。
- `verticalListSortingStrategy`：此策略針對垂直清單進行了最佳化，並支援虛擬化清單。
- `horizontalListSortingStrategy`：此策略針對水平清單進行了最佳化，並支援虛擬化清單。
- `rectSwappingStrategy`：使用此策略來實現可交換功能。

請確保使用最適合您正在建構的使用案例的排序策略。

對於進階使用案例，您也可以建構自訂排序策略。為此，請確保您正在建構的自訂策略接受傳遞給排序策略的參數並遵守預期的返回值。有關此內容的更多詳細資訊，請參閱內建排序策略的實作。

### Identifier

`SortableContext` 元件還可選地接受 `id` prop。如果沒有提供 `id`，系統將自動為您生成一個。`id` prop 用於進階使用案例。如果您正在建構自訂傳感器，您將可以存取每個可排序元素的 `data` prop，其中將包含與該可排序 context 相關聯的 `containerId`。

## 使用方法

:::info 資訊
為了讓 `SortableContext` 元件正常運作，請確保它是 `DndContext` 提供者的後代。
:::

您可以在同一個父 `DndContext` 提供者中巢狀嵌套多個 `SortableContext` 提供者。

您也可以在其他 `SortableContext` 提供者中巢狀嵌套 `SortableContext` 提供者，可以都在同一個 `DndContext` 提供者下，或者如果您想用不同的選項配置它們，每個都有自己的獨立 `DndContext` 提供者：

```tsx
// 不好的做法，缺少父 <DndContext>
<SortableContext>
  {/* ... */}
</SortableContext>

// 好的做法，基本設置
<DndContext>
  <SortableContext>
    {/* ... */}
  </SortableContext>
</DndContext>

// 好的做法，多個兄弟 Sortable contexts
<DndContext>
  <SortableContext>
    {/* ... */}
  </SortableContext>
  <SortableContext>
    {/* ... */}
  </SortableContext>
</DndContext>

// 好的做法，巢狀 DndContexts
<DndContext>
  <SortableContext items={["A", "B", "C"]}>
    <DndContext>
      <SortableContext items={["A", "B", "C"]}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  </SortableContext>
</DndContext>

// 不好的做法，巢狀 Sortable contexts 且 `id` 衝突
<DndContext>
  <SortableContext items={["A", "B", "C"]}>
    <SortableContext items={["A", "B", "C"]}>
      {/* ... */}
    </SortableContext>
  </SortableContext>
</DndContext>

// 好的做法，巢狀 Sortable contexts 且具有唯一 `id`s
<DndContext>
  <SortableContext items={["A", "B", "C"]}>
    <SortableContext items={[1, 2, 3]}>
      {/* ... */}
    </SortableContext>
  </SortableContext>
</DndContext>
```
