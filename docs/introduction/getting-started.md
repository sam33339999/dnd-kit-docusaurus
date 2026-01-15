---
id: getting-started
title: 快速開始
sidebar_label: 快速開始
---

# 快速開始

迫不及待想開始了嗎？這個快速入門指南將幫助您熟悉 dnd-kit 的核心概念。

在開始之前，請確保您已經按照《安裝》指南中的安裝步驟進行操作。

### Context Provider

### Context 提供者

首先，我們將設定應用程式的一般結構。為了讓 `useDraggable` 和 `useDroppable` Hook 正常運作，您需要確保使用它們的元件被包裝在 `<DndContext />` 元件中：

**App.jsx**

```jsx
import React from 'react';
import {DndContext} from '@dnd-kit/core';

import {Draggable} from './Draggable';
import {Droppable} from './Droppable';

function App() {
  return (
    <DndContext>
      <Draggable />
      <Droppable />
    </DndContext>
  )
}
```

### Droppable

接下來，讓我們設定您的第一個 **Droppable** 元件。為此，我們將使用 `useDroppable` Hook。

`useDroppable` Hook 對您的應用程式結構沒有強制要求。但至少，它要求您傳遞一個 ref 給您想要變成可放置區域的 DOM 元素。您還需要為所有可放置區域元件提供唯一的 `id` 屬性。

當 **可拖曳** 元素移動到您的可放置區域元素上方時，`isOver` 屬性將變成 true。

**Droppable.jsx**

```jsx
import React from 'react';
import {useDroppable} from '@dnd-kit/core';

function Droppable(props) {
  const {isOver, setNodeRef} = useDroppable({
    id: 'droppable',
  });
  const style = {
    color: isOver ? 'green' : undefined,
  };


  return (
    <div ref={setNodeRef} style={style}>
      {props.children}
    </div>
  );
}
```

### Draggable

接下來，讓我們看看如何實作我們的第一個 **Draggable** 元件。為此，我們將使用 `useDraggable` Hook。

`useDraggable` Hook 對您的應用程式結構沒有強制要求。但是，它確實要求您能夠將 listeners 和一個 ref 附加到您想要變成可拖曳的 DOM 元素上。您還需要為所有可拖曳元件提供唯一的 `id` 屬性。

在可拖曳項目被拾取後，`transform` 屬性將被填入您在螢幕上移動該項目所需的 `translate` 座標。

`transform` 物件遵循以下形狀：`{x: number, y: number, scaleX: number, scaleY: number}`

**Draggable.jsx**

```jsx
import React from 'react';
import {useDraggable} from '@dnd-kit/core';

function Draggable(props) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: 'draggable',
  });
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;


  return (
    <button ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {props.children}
    </button>
  );
}
```

從上面的範例可以看出，將現有元件轉換為可拖曳元件只需要幾行程式碼。

**提示：**

- 基於效能考量，我們建議您使用 `transform` 而非其他位置 CSS 屬性來移動被拖曳的元素。
- 您可能需要變更 Draggable 元件的 `z-index` 以確保它顯示在其他元素之上。
- 如果您的項目需要從一個容器移動到另一個容器，我們建議您使用 `<DragOverlay>` 元件。

手動將 `transform` 物件轉換為字串可能會覺得繁瑣。不用擔心，您可以透過從 `@dnd-kit/utilities` 套件匯入 `CSS` 工具來避免手動進行此操作：

```jsx
import {CSS} from '@dnd-kit/utilities';

// 在從 `useDraggable` 接收 `transform` 的元件中：
const style = {
  transform: CSS.Translate.toString(transform),
}
```

### 組裝所有部分

一旦您設定了 **Droppable** 和 **Draggable** 元件，您將需要回到設定 `<DndContext>` 元件的地方，以便您可以加入事件監聽器來回應觸發的不同事件。

在這個範例中，我們假設您想要將 `<Draggable>` 元件從外部移入您的 `<Droppable>` 元件中：

為此，您需要監聽 `<DndContext>` 的 `onDragEnd` 事件，以查看您的可拖曳項目是否已放置在可放置區域上：

**App.jsx**

```jsx
import React, {useState} from 'react';
import {DndContext} from '@dnd-kit/core';

import {Droppable} from './Droppable';
import {Draggable} from './Draggable';

function App() {
  const [isDropped, setIsDropped] = useState(false);
  const draggableMarkup = (
    <Draggable>Drag me</Draggable>
  );

  return (
    <DndContext onDragEnd={handleDragEnd}>
      {!isDropped ? draggableMarkup : null}
      <Droppable>
        {isDropped ? draggableMarkup : 'Drop here'}
      </Droppable>
    </DndContext>
  );

  function handleDragEnd(event) {
    if (event.over && event.over.id === 'droppable') {
      setIsDropped(true);
    }
  }
}
```

**Droppable.jsx**

```jsx
import React from 'react';
import {useDroppable} from '@dnd-kit/core';

export function Droppable(props) {
  const {isOver, setNodeRef} = useDroppable({
    id: 'droppable',
  });
  const style = {
    color: isOver ? 'green' : undefined,
  };


  return (
    <div ref={setNodeRef} style={style}>
      {props.children}
    </div>
  );
}
```

**Draggable.jsx**

```jsx
import React from 'react';
import {useDraggable} from '@dnd-kit/core';

export function Draggable(props) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: 'draggable',
  });
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;


  return (
    <button ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {props.children}
    </button>
  );
}
```

就這樣！您已經設定了您的第一個 **Droppable** 和 **Draggable** 元件。

### 更進一步

我們上面設定的範例有點簡單。在真實世界的範例中，您可能會有多個可放置容器，並且您可能希望能夠將項目從可放置容器中拖曳出來。

這裡有一個稍微複雜一點的範例，包含多個 **Droppable** 容器：

**App.jsx**

```jsx
import React, {useState} from 'react';
import {DndContext} from '@dnd-kit/core';

import {Droppable} from './Droppable';
import {Draggable} from './Draggable';

function App() {
  const containers = ['A', 'B', 'C'];
  const [parent, setParent] = useState(null);
  const draggableMarkup = (
    <Draggable id="draggable">Drag me</Draggable>
  );

  return (
    <DndContext onDragEnd={handleDragEnd}>
      {parent === null ? draggableMarkup : null}

      {containers.map((id) => (
        // 我們更新了 Droppable 元件，讓它接受 `id` prop
        // 並將它傳遞給 `useDroppable`
        <Droppable key={id} id={id}>
          {parent === id ? draggableMarkup : 'Drop here'}
        </Droppable>
      ))}
    </DndContext>
  );

  function handleDragEnd(event) {
    const {over} = event;

    // 如果項目被放置在容器上，將其設定為父容器
    // 否則將父容器重設為 `null`
    setParent(over ? over.id : null);
  }
};
```

**Droppable.jsx**

```jsx
import React from 'react';
import {useDroppable} from '@dnd-kit/core';

export function Droppable(props) {
  const {isOver, setNodeRef} = useDroppable({
    id: props.id,
  });
  const style = {
    color: isOver ? 'green' : undefined,
  };


  return (
    <div ref={setNodeRef} style={style}>
      {props.children}
    </div>
  );
}
```

**Draggable.jsx**

```jsx
import React from 'react';
import {useDraggable} from '@dnd-kit/core';

export function Draggable(props) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: props.id,
  });
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;


  return (
    <button ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {props.children}
    </button>
  );
}
```

我們希望這個快速入門指南已經讓您初步了解 @dnd-kit 的簡單和強大。還有更多東西需要學習，我們鼓勵您繼續閱讀關於您可以傳遞給 `<DndContext>`、`useDroppable` 和 `useDraggable` 的所有不同選項，閱讀它們各自的 API 文件。
