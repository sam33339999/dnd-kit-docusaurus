---
id: drag-overlay
title: DragOverlay
sidebar_label: DragOverlay
---

# DragOverlay

`DragOverlay` 元件渲染一個從正常文件流中移除的可拖曳覆蓋層。

## 使用方法

```tsx
import {DndContext, DragOverlay, useDraggable} from '@dnd-kit/core';

function App() {
  const [activeId, setActiveId] = useState(null);

  return (
    <DndContext onDragStart={(event) => setActiveId(event.active.id)}>
      {/* 您的可拖曳項目 */}
      <DragOverlay>
        {activeId ? <div>正在拖曳 {activeId}</div> : null}
      </DragOverlay>
    </DndContext>
  );
}
```

## Props

| Prop | 類型 | 描述 |
|------|------|-------------|
| children | `ReactNode` | 要渲染的覆蓋層內容 |
| modifiers | `Modifier[]` | 要套用的選用修飾器 |
| dropEffect | `DragOverlay['dropEffect']` | 視覺回饋樣式 |
| zIndex | `number` | 覆蓋層的 z-index |

## Wrapper Nodes

當使用 `DragOverlay` 時，如果您想要在覆蓋層中渲染可拖曳項目的不同版本，可以使用包裝節點模式。

## Ref Forwarding

或者，您可以使用 ref 轉發模式來避免引入額外的包裝節點。這是推薦的方法，因為它避免了不必要的 DOM 層級。
