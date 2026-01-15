---
id: sortable
title: Sortable 概觀
sidebar_label: Sortable 概觀
---

# Sortable

Sortable 預設套件提供建構可排序介面的建構區塊。

## 安裝

若要開始使用，請透過 `npm` 或 `yarn` 安裝 sortable 預設套件：

```bash
npm install @dnd-kit/sortable
```

## 概觀

如果您迫不及待想立即開始，以下是您需要的程式碼：

**App.jsx**

```tsx
import React, {useState} from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import {SortableItem} from './SortableItem';

function App() {
  const [items, setItems] = useState([1, 2, 3]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items}
        strategy={verticalListSortingStrategy}
      >
        {items.map(id => <SortableItem key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );

  function handleDragEnd(event) {
    const {active, over} = event;

    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }
}
```

**SortableItem.jsx**

```tsx
import React from 'react';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

function SortableItem(props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({id: props.id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {/* ... */}
    </div>
  );
}
```

對於大多數可排序清單，如果您的可排序清單是可捲動的，或者如果可捲動清單的內容高於視口的視窗，我們建議您使用 [DragOverlay](/docs/api-documentation/draggable/drag-overlay)。請查看下方的 [可排序拖曳覆蓋層指南](#drag-overlay) 以了解更多資訊。

## 架構

Sortable 預設套件建構在 `@dnd-kit/core` 公開的基本元件之上，以協助建構可排序介面。

Sortable 預設套件公開了兩個主要概念：[SortableContext](#sortable-context) 和 [useSortable](#usesortable) hook：

- `SortableContext` 透過 context 提供被 `useSortable` hook 消費的資訊。
- `useSortable` hook 是一個組合了 [useDroppable](/docs/api-documentation/droppable) 和 [useDraggable](/docs/api-documentation/draggable) hooks 的抽象：

### 單一容器

從高層次來看，實作**單一容器的可排序清單**的應用程式結構如下所示：

### 多個容器

若要實作可拖曳項目可以放置在**多個容器**中的可排序清單，應用程式結構是相同的，但我們添加與容器數量相同的 `SortableContext` 提供者：

在此範例中，我們將使用 `DndContext` 的 `onDragOver` 回呼函數來偵測可拖曳元素何時移動到不同的容器上方，以便在拖曳時將其插入到該新容器中。

如果您仔細觀察上圖，您可能也注意到我們在每個 sortable context 周圍添加了一個 droppable 區域。這不是必需的，但可能是大多數人想要的行為。如果您將所有可排序項目從一列移動到另一列，您將需要為空列提供一個 droppable 區域，以便您可以將可排序項目拖回該空列：

## 概念

### Sortable Context

除了 [DndContext 提供者](/docs/introduction/getting-started#context-provider)之外，Sortable 預設套件還需要自己的 context 提供者，其中包含與每個可排序項目關聯的唯一識別碼的**已排序**陣列：

```tsx
import React, {useState} from 'react';
import {DndContext} from '@dnd-kit/core';
import {SortableContext} from '@dnd-kit/sortable';

function App() {
  const [items] = useState(['1', '2', '3']);

  return (
    <DndContext>
      <SortableContext items={items}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  );
}
```

`SortableContext` 透過 context 提供被 `useSortable` hook 消費的資訊，這將在下一節中更詳細地介紹。

:::info 資訊
重要的是，傳遞給 `SortableContext` 的 `items` prop 必須按照項目渲染的順序排序，否則您可能會看到意外的結果。
:::

它不公開任何回呼 props。若要知曉可排序（可拖曳）項目何時被拾取或移動到另一個可排序（可放置）項目上方，請使用 `DndContext` 的回呼 props：

```tsx
import React, {useState} from 'react';
import {DndContext} from '@dnd-kit/core';
import {SortableContext} from '@dnd-kit/sortable';

function App() {
  const [items] = useState(['1', '2', '3']);

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <SortableContext items={items}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  );

  function handleDragEnd(event) {
    /* ... */
  }
}
```

:::warning 警告
為了讓 `SortableContext` 元件正常運作，請確保它是 `DndContext` 提供者的後代。您可以在同一個父 `DndContext` 中巢狀嵌套多個 `SortableContext` 元件。
:::

### useSortable

如上所述，`useSortable` hook 結合了 [useDraggable](/docs/api-documentation/draggable) 和 [useDroppable](/docs/api-documentation/droppable) hooks，將元素連接為可拖曳來源和放置目標：

:::info 資訊
在大多數情況下，可拖曳和可放置 hooks 將附加到同一個節點，因此大小相同。它們在上圖中為了說明目的而被表示為不同的節點。
:::

如果您已經熟悉 [useDraggable](/docs/api-documentation/draggable) hook，那麼 [useSortable](/docs/presets/sortable/usesortable) hook 應該看起來非常熟悉，因為它是建構在其之上的抽象。

除了 `attributes`、`listeners`、`transform` 和 `setNodeRef` 屬性（如果您之前使用過 `useDraggable` hook，應該已經熟悉了這些屬性）之外，您會注意到 `useSortable` hook 還提供了一個 `transition` 屬性。

對於 `useSortable`，`transform` 屬性表示可排序項目需要應用過渡到其新位置的位移和縮放變換，而無需更新 DOM 順序。

當沒有使用 [DragOverlay](/docs/api-documentation/draggable/drag-overlay) 時，`useSortable` hook 的 `transform` 屬性行為類似於 [useDraggable](/docs/api-documentation/draggable) hook 的 [transform](/docs/api-documentation/draggable#transforms) 屬性對於活動可排序項目的行為。

**SortableItem.jsx**

```tsx
import React from 'react';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

function SortableItem(props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({id: props.id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {/* ... */}
    </div>
  );
}
```

預設的過渡效果是 250 毫秒，緩動函數設置為 ease，但您可以自訂它並傳遞任何有效的 [CSS transition timing function](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-timing-function)，或者將 transition 參數設置為 null 以完全禁用過渡效果：

```tsx
const {
  transition,
} = useSortable({
  id: props.id,
  transition: {
    duration: 150, // 毫秒
    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  },
});
```

有關 `useSortable` hook 的更多詳細資訊，請閱讀完整的 [API 文件](/docs/presets/sortable/usesortable)。

### 傳感器

傳感器是一種用於管理和監聽不同輸入方法的抽象。如果您不熟悉傳感器的概念，我們建議您先閱讀[傳感器介紹](/docs/api-documentation/sensors)。

預設情況下，[鍵盤](/docs/api-documentation/sensors/keyboard)傳感器會沿著按下的方向鍵方向將活動可拖曳項目移動 25 像素。這是一個任意的預設值，可以使用鍵盤傳感器的 `coordinateGetter` 選項進行自訂。

Sortable 預設套件提供了一個用於鍵盤傳感器的自訂座標獲取器函數，該函數將活動可拖曳項目移動到同一 `DndContext` 內給定方向上最近的可排序元素。

要使用它，請從 `@dnd-kit/sortable` 導入提供的 `sortableKeyboardCoordinates` 座標獲取器函數，並將其傳遞給鍵盤傳感器的 `coordiniateGetter` 選項。

在此範例中，我們還將設置 [指標](/docs/api-documentation/sensors/pointer)傳感器，這是當沒有定義傳感器時在 `DndContext` 上預設啟用的另一個傳感器。我們使用 `useSensor` 和 `useSensors` hooks 來初始化傳感器：

```tsx
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';

function App() {
  const [items] = useState(['1', '2', '3']);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext sensors={sensors}>
      <SortableContext items={items}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  );
}
```

如果您想使用 [滑鼠](/docs/api-documentation/sensors/mouse) 和 [觸控](/docs/api-documentation/sensors/touch) 傳感器而不是 [指標](/docs/api-documentation/sensors/pointer) 傳感器，只需初始化那些傳感器即可：

```tsx
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';

function App() {
  const [items] = useState(['1', '2', '3']);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      // 要求滑鼠移動 10 像素後才啟動
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(TouchSensor, {
      // 按下延遲 250ms，容許 5px 的移動
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext sensors={sensors}>
      <SortableContext items={items}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  );
}
```

要了解更多關於傳感器的資訊，請閱讀有關傳感器的深入文件：

[傳感器](/docs/api-documentation/sensors)

### Sorting Strategies

### 排序策略

Sortable 預設套件支援的使用案例包括垂直清單、水平清單、網格和虛擬化清單。由於支援的使用案例多樣化，很難編寫單一策略來涵蓋所有這些不同的使用案例。相反，sortable 預設套件公開了許多不同的策略供您使用，這些策略是為這些各種使用案例量身定制的：

- `rectSortingStrategy`：這是預設值，適用於大多數使用案例。此策略不支援虛擬化清單。
- `verticalListSortingStrategy`：此策略針對垂直清單進行了最佳化，並支援虛擬化清單。
- `horizontalListSortingStrategy`：此策略針對水平清單進行了最佳化，並支援虛擬化清單。
- `rectSwappingStrategy`：使用此策略來實現可交換功能。

請確保使用最適合您正在建構的使用案例的排序策略。

### 碰撞檢測演算法

`DndContext` 的預設碰撞檢測演算法是 [矩形相交](/docs/api-documentation/context-provider/collision-detection-algorithms#rectangle-intersection) 演算法。雖然矩形相交策略非常適合許多使用案例，但它可能比較嚴格，因為它需要可拖曳和可放置的邊界矩形直接接觸和相交。

對於可排序清單，我們建議使用更寬鬆的碰撞檢測策略，例如 [最近中心](/docs/api-documentation/context-provider/collision-detection-algorithms#closest-center) 或 [最近角落](/docs/api-documentation/context-provider/collision-detection-algorithms#closest-corners) 演算法。

在此範例中，我們將使用最近中心演算法：

```tsx
import {DndContext, closestCenter} from '@dnd-kit/core';
import {SortableContext} from '@dnd-kit/sortable';

function App() {
  const [items] = useState(['1', '2', '3']);

  return (
    <DndContext collisionDetection={closestCenter}>
      <SortableContext items={items}>
        {/* ... */}
      </SortableContext>
    </DndContext>
  );
}
```

要了解更多關於碰撞檢測演算法以及何時使用其中一個，請閱讀我們關於碰撞檢測演算法的指南：

[碰撞檢測演算法](/docs/api-documentation/context-provider/collision-detection-algorithms)

## 連接所有部分

首先，讓我們繼續渲染所有可排序項目：

**App.jsx**

```tsx
import React, {useState} from 'react';
import {DndContext} from '@dnd-kit/core';
import {SortableContext} from '@dnd-kit/sortable';

import {SortableItem} from './SortableItem';

function App() {
  const [items] = useState(['1', '2', '3']);

  return (
    <DndContext>
      <SortableContext items={items}>
        {items.map(id => <SortableItem key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );
}
```

**SortableItem.jsx**

（與上面的 SortableItem.jsx 相同）

接下來，讓我們為 `DndContext` 連接自訂傳感器並添加自訂碰撞檢測策略：

**App.jsx**

```tsx
import React, {useState} from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';

import {SortableItem} from './SortableItem';

function App() {
  const [items] = useState(['1', '2', '3']);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter}>
      <SortableContext items={items}>
        {items.map(id => <SortableItem key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );
}
```

**SortableItem.jsx**

（與上面的 SortableItem.jsx 相同）

在此範例中，我們將建構一個垂直可排序清單，因此我們將使用 `verticalListSortingStrategy` 排序策略：

```tsx
import React, {useState} from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import {SortableItem} from './SortableItem';

function App() {
  const [items] = useState(['1', '2', '3']);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter}>
      <SortableContext
        items={items}
        strategy={verticalListSortingStrategy}
      >
        {items.map(id => <SortableItem key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );
}
```

最後，我們需要在 `DndContext` 提供者上設置事件處理器，以便在拖曳結束時更新項目的順序：

```tsx
import React, {useState} from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import {SortableItem} from './SortableItem';

function App() {
  const [items, setItems] = useState(['1', '2', '3']);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items}
        strategy={verticalListSortingStrategy}
      >
        {items.map(id => <SortableItem key={id} id={id} />)}
      </SortableContext>
    </DndContext>
  );

  function handleDragEnd(event) {
    const {active, over} = event;

    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }
}
```

### Drag Overlay

對於大多數可排序清單，如果您的可排序清單是可捲動的，或者如果可捲動清單的內容高於視口的視窗，我們建議您使用 [DragOverlay](/docs/api-documentation/draggable/drag-overlay)。

`<DragOverlay>` 元件提供了一種渲染可拖曳覆蓋層的方法，該覆蓋層從正常文件流中移除並相對於視口定位。拖曳覆蓋層還實現了放置動畫。

使用 `DragOverlay` 元件時的一個**常見錯誤**是在 `DragOverlay` 內渲染調用 `useSortable` 的同一個元件。這將導致意外的結果，因為兩個元件都將使用相同的 `id` 調用 `useDraggable`，從而導致 `id` 衝突，因為 `useSortable` 是建構在 `useDraggable` 之上的抽象。

相反，請建立一個您打算在拖曳覆蓋層中渲染的元件的呈現版本，以及另一個可排序的版本並渲染呈現的元件。有兩種建議的模式，可以使用 [包裝節點](/docs/api-documentation/draggable/drag-overlay#wrapper-nodes) 或 [ref 轉發](/docs/api-documentation/draggable/drag-overlay#ref-forwarding)。

在此範例中，我們將使用 [ref 轉發](/docs/api-documentation/draggable/drag-overlay#ref-forwarding) 模式以避免引入包裝節點：

**App.jsx**

```tsx
import React, {useState} from 'react';
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

import {SortableItem} from './SortableItem';
import {Item} from './Item';

function App() {
  const [activeId, setActiveId] = useState(null);
  const [items, setItems] = useState(['1', '2', '3']);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items}
        strategy={verticalListSortingStrategy}
      >
        {items.map(id => <SortableItem key={id} id={id} />)}
      </SortableContext>
      <DragOverlay>
        {activeId ? <Item id={activeId} /> : null}
      </DragOverlay>
    </DndContext>
  );

  function handleDragStart(event) {
    const {active} = event;
    setActiveId(active.id);
  }

  function handleDragEnd(event) {
    const {active, over} = event;

    if (active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.indexOf(active.id);
        const newIndex = items.indexOf(over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }

    setActiveId(null);
  }
}
```

**SortableItem.jsx**

（與上面的 SortableItem.jsx 相同）

**Item.jsx**

（與上面的 Item.jsx 相同，但不使用 useSortable）
