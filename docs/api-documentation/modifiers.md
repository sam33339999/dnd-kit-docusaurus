---
id: modifiers
title: 修飾器
sidebar_label: 修飾器
---

# 修飾器

修飾器讓您可以動態修改傳感器偵測到的移動座標。它們可用於廣泛的使用案例，例如：

- 限制移動到單一軸向
- 限制移動到可拖曳節點容器的邊界矩形
- 限制移動到可拖曳節點捲動容器的邊界矩形
- 套用阻力或限制移動

## 安裝

若要開始使用修飾器，請透過 yarn 或 npm 安裝修飾器套件：

```bash
npm install @dnd-kit/modifiers
```

## 使用方法

修飾器套件包含許多有用的修飾器，可以套用在 [DndContext](/docs/api-documentation/context-provider) 以及 [DragOverlay](/docs/api-documentation/draggable/drag-overlay) 上。

```tsx
import {DndContext, DragOverlay} from '@dnd-kit';
import {
  restrictToVerticalAxis,
  restrictToWindowEdges,
} from '@dnd-kit/modifiers';

function App() {
  return (
    <DndContext modifiers={[restrictToVerticalAxis]}>
      {/* ... */}
      <DragOverlay modifiers={[restrictToWindowEdges]}>
        {/* ... */}
      </DragOverlay>
    </DndContext>
  )
}
```

從上面的範例可以看出，`DndContext` 和 `DragOverlay` 可以有不同的修飾器。

## 內建修飾器

### 限制移動到單一軸向

#### restrictToHorizontalAxis

僅限制移動到水平軸向。

#### restrictToVerticalAxis

僅限制移動到垂直軸向。

### 限制移動到容器的邊界矩形

#### restrictToWindowEdges

限制移動到視窗的邊緣。此修飾器可用於防止 `DragOverlay` 被移到視窗邊界之外。

#### restrictToParentElement

限制移動到被拾取的可拖曳項目的父元素。

#### restrictToFirstScrollableAncestor

限制移動到被拾取的可拖曳項目的第一個可捲動祖先元素。

### 對齊網格

#### createSnapModifier

創建修飾器以對齊到給定網格大小的函數。

```tsx
import {createSnapModifier} from '@dnd-kit/modifiers';

const gridSize = 20; // 像素
const snapToGridModifier = createSnapModifier(gridSize);
```

## 建構自訂修飾器

若要建構您自己的自訂修飾器，請參閱 `@dnd-kit/modifiers` 的內建修飾器實作：https://github.com/clauderic/dnd-kit/tree/master/packages/modifiers/src

例如，以下是一個創建對齊網格修飾器的實作：

```tsx
const gridSize = 20;

function snapToGrid(args) {
  const {transform} = args;

  return {
    ...transform,
    x: Math.ceil(transform.x / gridSize) * gridSize,
    y: Math.ceil(transform.y / gridSize) * gridSize,
  };
}
```
