---
id: context-provider
title: DndContext
sidebar_label: Context 提供者
---

# DndContext

## 應用程式結構

### Context 提供者

為了讓您的 [Droppable](/docs/api-documentation/droppable) 和 [Draggable](/docs/api-documentation/draggable) 元件能夠彼此互動，您需要確保使用它們的 React 樹部分被嵌套在父元件 `<DndContext>` 中。`<DndContext>` 提供者利用 [React Context API](https://reactjs.org/docs/context.html) 在可拖曳和可放置元件和 Hook 之間共享資料。

> React context 提供了一種方法可以透過元件樹傳遞資料，而不需要在每個層級手動傳遞 props。

因此，使用 `useDraggable`、`useDroppable` 或 `DragOverlay` 的元件將需要被嵌套在 `DndContext` 提供者中。

它們不需要是直接的後代元件，但樹中某處需要有一個父層的 `<DndContext>` 提供者。

```tsx
import React from 'react';
import {DndContext} from '@dnd-kit/core';

function App() {
  return (
    <DndContext>
      {/* 使用 `useDraggable`、`useDroppable` 的元件 */}
    </DndContext>
  );
}
```

### 巢狀結構

您也可以在其他 `<DndContext>` 提供者中巢狀嵌套 `<DndContext>` 提供者，以實現彼此獨立的可拖曳/可放置介面。

```tsx
import React from 'react';
import {DndContext} from '@dnd-kit/core';

function App() {
  return (
    <DndContext>
      {/* 使用 `useDraggable`、`useDroppable` 的元件 */}
      <DndContext>
        {/* ... */}
      </DndContext>
      <DndContext>
        {/* ... */}
      </DndContext>
    </DndContext>
  );
}
```

當巢狀嵌套 `DndContext` 提供者時，請記住 `useDroppable` 和 `useDraggable` Hook 只能存取該 context 內的其他可拖曳和可放置節點。

如果多個 `DndContext` 提供者正在監聽同一個事件，事件將被第一個包含被該事件啟動的 [Sensor](/docs/api-documentation/sensors) 的 `DndContext` 捕獲，類似於 [事件在 DOM 中冒泡](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events#Event_bubbling_and_capture) 的方式。

## Props

```tsx
interface Props {
  announcements?: Announcements;
  autoScroll?: boolean;
  cancelDrop?: CancelDrop;
  children?: React.ReactNode;
  collisionDetection?: CollisionDetection;
  layoutMeasuring?: Partial<LayoutMeasuring>;
  modifiers?: Modifiers;
  screenReaderInstructions?: ScreenReaderInstructions;
  sensors?: SensorDescriptor<any>[];
  onDragStart?(event: DragStartEvent): void;
  onDragMove?(event: DragMoveEvent): void;
  onDragOver?(event: DragOverEvent): void;
  onDragEnd?(event: DragEndEvent): void;
  onDragCancel?(): void;
}
```

### 事件處理器

從上面的 props 列表中可以看出，`<DndContext>` 發出了許多不同的事件，您可以監聽這些事件並決定如何處理。

您可以監聽的主要事件有：

#### onDragStart

當滿足該 [sensor](/docs/api-documentation/sensors) 的 [啟動條件](/docs/api-documentation/sensors#concepts) 的拖曳事件發生時觸發，同時包含被拾取的可拖曳元素的唯一識別碼。

#### onDragMove

當 [可拖曳](/docs/api-documentation/draggable) 項目移動時隨時觸發。根據啟動的 [sensor](/docs/api-documentation/sensors#activators)，這可能是例如 [Pointer](/docs/api-documentation/sensors/pointer) 移動或按下 [Keyboard](/docs/api-documentation/sensors/keyboard) 移動鍵時。

#### onDragOver

當 [可拖曳](/docs/api-documentation/draggable) 項目移動到 [可放置](/docs/api-documentation/droppable) 容器上方時觸發，同時包含該可放置容器的唯一識別碼。

#### onDragEnd

在可拖曳項目被放置後觸發。

此事件包含有關活動可拖曳 `id` 的資訊，以及有關可拖曳項目是否被放置 `over` 的資訊。

如果當可拖曳項目被放置時沒有 [偵測到碰撞](/docs/api-documentation/context-provider/collision-detection-algorithms)，`over` 屬性將為 `null`。如果偵測到碰撞，`over` 屬性將包含其被放置的可放置的 `id`。

:::info 重要提示
重要的是要理解 `onDragEnd` 事件 **不會**將可拖曳項目移動到可放置容器中。

相反，它提供有關哪個可拖曳項目被放置以及放置時是否位於可放置容器上方的 **資訊**。

這取決於 `DndContext` 的 **消費者** 來決定如何處理該資訊以及如何對其做出反應，例如，透過更新（或不更新）其內部狀態以響應該事件，以便項目在不同的父可放置區中以宣告方式呈現。
:::

#### onDragCancel

如果拖曳操作被取消則觸發，例如，如果使用者在拖曳可拖曳項目時按下 escape。

### 無障礙

有關可拖曳和可放置元件的無障礙性的更多詳細資訊和最佳實踐，請閱讀無障礙部分：

[無障礙](/docs/guides/accessibility)

#### 宣告

使用 `announcements` prop 來客製化當可拖曳項目被拾取、移動到可放置區域上方以及被放置時在即時區域中宣佈的螢幕閱讀器宣告。

預設的宣告是：

```tsx
const defaultAnnouncements = {
  onDragStart(id) {
    return `Picked up draggable item ${id}.`;
  },
  onDragOver(id, overId) {
    if (overId) {
      return `Draggable item ${id} was moved over droppable area ${overId}.`;
    }
    return `Draggable item ${id} is no longer over a droppable area.`;
  },
  onDragEnd(id, overId) {
    if (overId) {
      return `Draggable item was dropped over droppable area ${overId}`;
    }
    return `Draggable item ${id} was dropped.`;
  },
  onDragCancel(id) {
    return `Dragging was cancelled. Draggable item ${id} was dropped.`;
  },
};
```

雖然這些預設宣告是涵蓋大多數簡單使用情境的合理預設值，但您最了解您的應用程式，我們強烈建議您客製化這些宣告，以提供更適合您正在建立的使用情境的螢幕閱讀器體驗。

#### Screen Reader Instructions

#### 螢幕閱讀器指令

使用 `screenReaderInstructions` prop 來客製化當焦點移動時讀給螢幕閱讀器的指令。

### 自動捲動

使用可選的 `autoScroll` boolean prop 來暫時或永久禁用此 `DndContext` 中使用的所有傳感器的自動捲動。

也可以使用傳感器的靜態屬性 `autoScrollEnabled` 在個別傳感器基礎上禁用自動捲動。例如，[Keyboard sensor](/docs/api-documentation/sensors/keyboard) 內部管理捲動，因此靜態屬性 `autoScrollEnabled` 設定為 `false`。

### 碰撞檢測

使用 `collisionDetection` prop 來客製化用於偵測 `DndContext` 提供者內的可拖曳節點和可放置區域之間碰撞的碰撞檢測演算法。

預設的碰撞檢測演算法是 [矩形相交](/docs/api-documentation/context-provider/collision-detection-algorithms#rectangle-intersection) 演算法。

內建的碰撞檢測演算法有：

- [矩形相交](/docs/api-documentation/context-provider/collision-detection-algorithms#rectangle-intersection)
- [最近中心](/docs/api-documentation/context-provider/collision-detection-algorithms#closest-center)
- [最近角落](/docs/api-documentation/context-provider/collision-detection-algorithms#closest-corners)

您也可以建立自訂的碰撞檢測演算法或組合現有的演算法。

要了解更多，請閱讀碰撞檢測指南：

[碰撞檢測演算法](/docs/api-documentation/context-provider/collision-detection-algorithms)

### 傳感器

傳感器是一種用於偵測不同輸入方法的抽象，以便啟動拖曳操作、響應移動以及結束或取消操作。

`DndContext` 使用的預設傳感器是 [Pointer](/docs/api-documentation/sensors/pointer) 和 [Keyboard](/docs/api-documentation/sensors/keyboard) 傳感器。

要了解如何客製化傳感器或如何將不同的傳感器傳遞給 `DndContext`，請閱讀傳感器指南：

[傳感器](/docs/api-documentation/sensors)

### 修飾器

修飾器讓您可以動態修改傳感器偵測到的移動座標。它們可用於廣泛的使用情境，例如：

- 限制移動到單一軸向
- 限制移動到可拖曳節點容器的邊界矩形
- 限制移動到可拖曳節點捲動容器的邊界矩形
- 套用阻力或限制移動

要了解有關如何使用修飾器的更多資訊，請閱讀修飾器指南：

[修飾器](/docs/api-documentation/modifiers)

### Layout 測量

您可以使用 `layoutMeasuring` prop 配置 `DndContext` 應該何時以及如何頻繁地測量其可放置元素。

`frequency` 參數控制應該多頻繁地測量 layout。預設情況下，layout 測量設定為 `optimized`，它僅根據 `strategy` 測量 layout。

指定以下策略之一：

- `LayoutMeasuringStrategy.WhileDragging`：預設行為，僅在拖曳開始後立即測量可放置元素。
- `LayoutMeasuringStrategy.BeforeDragging`：在拖曳開始之前和拖曳結束後立即測量可放置元素。
- `LayoutMeasuringStrategy.Always`：在拖曳開始之前、拖曳開始後立即以及拖曳結束後測量可放置元素。

範例用法：

```tsx
import {DndContext, LayoutMeasuringStrategy} from '@dnd-kit/core';

<DndContext layoutMeasuring={{strategy: LayoutMeasuringStrategy.Always}} />
```
