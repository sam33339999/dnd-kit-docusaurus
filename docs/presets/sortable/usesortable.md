---
id: usesortable
title: useSortable
sidebar_label: useSortable
---

# useSortable

`useSortable` hook 是一個組合了 [useDroppable](/docs/api-documentation/droppable) 和 [useDraggable](/docs/api-documentation/draggable) hooks 的抽象。

:::info 資訊
為了正常運作，`useSortable` hook 需要在樹中較高層級的 [SortableContext](/docs/presets/sortable/sortable-context) 提供者的後代中使用。
:::

## 使用方法

如果您已經熟悉 [useDraggable](/docs/api-documentation/draggable) hook，那麼 `useSortable` hook 應該看起來非常熟悉，因為它是建構在其之上的抽象。

除了 `attributes`、`listeners`、`transform` 和 `setNodeRef` 參數（如果您之前使用過 `useDraggable` hook，應該已經熟悉這些參數）之外，您會注意到 `useSortable` hook 還提供了一個 [transition](#transform) 參數。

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
    <li ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {/* ... */}
    </li>
  );
}
```

## 屬性

### Listeners

`listeners` 屬性包含父 [DndContext](/docs/api-documentation/context-provider#props) 提供者上定義的每個 [Sensor](/docs/api-documentation/sensors) 的 [啟動事件處理器](/docs/api-documentation/sensors#activators)。

它應該附加到您希望用作啟動排序事件的啟動器的節點上。在大多數情況下，這將是與傳遞給 `setNodeRef` 的節點相同的節點，但不一定如此。例如，當實作帶有「拖曳把手」的可排序元素時，ref 應該附加到應該可排序的父節點，但監聽器可以附加到把手節點。

有關 `listeners` 屬性的更多詳細資訊，請參閱 [useDraggable](/docs/api-documentation/draggable) 文件。

### Attributes

`useSortable` hook 為可拖曳項目提供了一組合理的預設屬性。我們建議您將這些附加到您的可拖曳元素，但如果您不這樣做，也不會有任何問題。

有關 `attributes` 屬性的更多詳細資訊，請參閱 [useDraggable](/docs/api-documentation/draggable) 文件。

### Transform

`transform` 屬性表示可排序項目需要應用過渡到其新位置的位移和縮放變換，而無需更新 DOM 順序。

當沒有使用 [DragOverlay](/docs/api-documentation/draggable/drag-overlay) 時，`useSortable` hook 的 `transform` 屬性行為類似於 [useDraggable](/docs/api-documentation/draggable) hook 的 [transform](/docs/api-documentation/draggable#transforms) 屬性對於活動可排序項目的行為。

### Node ref

為了讓 `useSortable` hook 正常運作，它需要將 `setNodeRef` 屬性附加到您打算變成可排序元素的 HTML 元素上：

```tsx
function SortableItem(props) {
  const {setNodeRef} = useDraggable({
    id: props.id,
  });

  return (
    <li ref={setNodeRef}>
      {/* ... */}
    </li>
  );
}
```

請記住，`ref` 應該分配給您想要變成可拖曳的外部容器，但这不一定需要與監聽器附加的容器一致：

```tsx
function SortableItem(props) {
  const {arguments, listeners, setNodeRef} = useDraggable({
    id: props.id,
  });

  return (
    <li ref={setNodeRef}>
      {/* ... */}
      <button {...listeners} {...arguments}>拖曳把手</button>
    </li>
  );
}
```

由於 `useSortable` hook 只是建構在 [useDraggable](/docs/api-documentation/draggable) 和 [useDroppable](/docs/api-documentation/droppable/usedroppable) hooks 之上的抽象，因此在某些進階使用案例中，您也可以使用 `setDroppableNodeRef` 和 `setDraggableNodeRef` 屬性將它們連接到不同的節點。例如，如果您希望可拖曳元素具有與將可排序的可放置元素不同的尺寸：

```tsx
function SortableItem(props) {
  const {setDraggableNodeRef, setDroppableNodeRef} = useDraggable({
    id: props.id,
  });

  return (
    <li ref={setDroppableNodeRef}>
      {/* ... */}
      <button ref={setDraggableNodeRef}>拖曳我</button>
    </li>
  );
}
```

### Activator

#### setActivatorNodeRef

監聽器可以附加到與 `setNodeRef` 附加的節點不同的節點。

一個常見的範例是在實作拖曳把手並將監聽器附加到拖曳把手時：

```tsx
function SortableItem(props) {
  const {listeners, setNodeRef} = useSortable({
    id: props.id,
  });

  return (
    <li ref={setNodeRef}>
      {/* ... */}
      <button {...listeners}>拖曳把手</button>
    </li>
  );
}
```

當啟動節點與可拖曳節點不同時，我們建議在啟動節點上設置啟動節點 ref：

```tsx
function SortableItem(props) {
  const {listeners, setNodeRef, setActivatorNodeRef} = useSortable({
    id: props.id,
  });

  return (
    <li ref={setNodeRef}>
      {/* ... */}
      <button ref={setActivatorNodeRef} {...listeners}>拖曳把手</button>
    </li>
  );
}
```

這有助於 @dnd-kit 更準確地處理自動焦點管理，並且可以被傳感器存取以增強啟動約束。

:::info 資訊
焦點管理由 [@dnd-kit](https://github.com/dnd-kit) 自動處理。當啟動事件是鍵盤事件時，焦點將自動恢復到啟動節點的第一個可焦點節點。

如果沒有通過 `setActivatorNodeRef` 設置啟動節點，焦點將自動恢復到通過 `setNodeRef` 註冊的可拖曳節點的第一個可焦點節點。
:::

### Transition

請參閱下面的 [transition 參數](#transition-1) 文件。

## 參數

### Identifier

`id` 參數是一個應該是唯一的 `string` 或 `number`。

由於 `useSortable` 是建構在 `useDroppable` 和 `useDraggable` hooks 之上的抽象，這兩個 hooks 都需要唯一識別碼，因此 `useSortable` hook 也需要唯一識別碼。

傳遞給 `useSortable` 的 `id` 參數的參數應該與父 [SortableContext](/docs/presets/sortable/sortable-context) 提供者的 `items` 陣列中傳遞的 `id` 相符。

### Disabled

如果您想暫時禁用可排序項目的互動，請將 `disabled` 參數設置為 `true`。

### Transition

transition 參數為您控制 `transition` 屬性的值。它方便地在未拖曳時禁用 transform 過渡效果，但確保在拖曳操作結束或取消時項目過渡回到其最終位置。

它還為正在被拖曳的活動可排序元素禁用過渡效果，除非正在使用 [DragOverlay](/docs/api-documentation/draggable/drag-overlay)。

預設的過渡效果是 250 毫秒，緩動函數設置為 ease，但您可以自訂它並傳遞任何有效的 [CSS transition timing function](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-timing-function)。

```tsx
const {
  transition,
} = useSortable({
  transition: {
    duration: 150, // 毫秒
    easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
  },
});
```

確保將 `transition` 樣式屬性傳遞到應用了 `transform` 屬性的同一個節點：

```tsx
import React from 'react';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

function SortableItem(props) {
  const {
    transform,
    transition,
  } = useSortable({id: props.id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li style={style}>
      {/* ... */}
    </li>
  );
}
```

如果您喜歡，您也可以使用 CSS 變數來管理 `transform` 和 `transition` 屬性：

```tsx
import React from 'react';
import {useSortable} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

function SortableItem(props) {
  const {
    transform,
    transition,
  } = useSortable({id: props.id});

  const style = {
    '--translate-x': transform ? transform.x : 0,
    '--translate-y': transform ? transform.y : 0,
    '--transition': transition,
  };

  return (
    <li style={style}>
      {/* ... */}
    </li>
  );
}
```

要完全禁用過渡效果，請將 `transition` 參數設置為 `null`：

```tsx
const {
  transition,
} = useSortable({
  transition: null,
});
```

如果您更喜歡自己管理過渡效果，您也可以選擇這樣做，但我們不建議這樣做。

### Sorting strategy

可選地，您可以傳遞與傳遞給父 `SortableContext` 提供者的[全局排序策略](/docs/presets/sortable/sortable-context#strategy)不同的本地排序策略。
