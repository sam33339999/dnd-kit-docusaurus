---
id: usedroppable
title: useDroppable
sidebar_label: useDroppable
---

# useDroppable

## Arguments

```tsx
interface UseDroppableArguments {
  id: string | number;
  disabled?: boolean;
  data?: Record<string, any>;
}
```

### Identifier

`id` 參數是一個 `string` 或 `number`，應該是唯一識別碼，這意味著在給定的 [DndContext](/docs/api-documentation/context-provider) 提供者內不應該有其他可放置元素共用相同的識別碼。

如果您正在建構同時使用 `useDroppable` 和 `useDraggable` hooks 的元件，它們可以共用相同的識別碼，因為可放置元素儲存在與可拖曳元素不同的鍵值儲存中。

### Disabled

由於 [hooks 不能條件性地調用](https://reactjs.org/docs/hooks-rules.html)，請使用 `disabled` 參數並將其設置為 `true`，如果您需要暫時禁用可放置區域。

### Data

`data` 參數用於進階使用案例，您可能需要在事件處理器、修飾器或自訂傳感器中存取有關可放置元素的額外資料。

例如，如果您正在建構可排序預設套件，您可以使用 `data` 屬性來儲存可排序清單中可放置元素的索引，以便在自訂傳感器中存取它。

```tsx
const {setNodeRef} = useDroppable({
  id: props.id,
  data: {
    index: props.index,
  },
});
```

另一個 `data` 參數可能有用的更進階範例是建立可拖曳節點和可放置區域之間的關係，例如，指定您的可放置接受哪些類型的可拖曳節點：

```tsx
import {DndContext, useDraggable, useDroppable} from '@dnd-kit/core';

function Droppable() {
  const {setNodeRef} = useDroppable({
    id: 'droppable',
    data: {
      accepts: ['type1', 'type2'],
    },
  });

  /* ... */
}

function Draggable() {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: 'draggable',
    data: {
      type: 'type1',
    },
  });

  /* ... */
}

function App() {
  return (
    <DndContext onDragEnd={handleDragEnd}>
      /* ... */
    </DndContext>
  );

  function handleDragEnd(event) {
    const {active, over} = event;

    if (over && over.data.current.accepts.includes(active.data.current.type)) {
      // 執行操作
    }
  }
}
```

## Properties

```tsx
{
  rect: React.MutableRefObject<LayoutRect | null>;
  isOver: boolean;
  node: React.RefObject<HTMLElement>;
  over: {id: UniqueIdentifier} | null;
  setNodeRef(element: HTMLElement | null): void;
}
```

### Node

#### setNodeRef

為了讓 `useDroppable` hook 正常運作，它需要將 `setNodeRef` 屬性附加到您打算變成可放置區域的 HTML 元素上：

```tsx
function Droppable(props) {
  const {setNodeRef} = useDroppable({
    id: props.id,
  });

  return (
    <div ref={setNodeRef}>
      {/* ... */}
    </div>
  );
}
```

#### node

傳遞給 `setNodeRef` 的當前節點的 [ref](https://reactjs.org/docs/refs-and-the-dom.html)。

#### rect

對於進階使用案例，如果您需要可放置區域的邊界矩形測量。

### Over

#### isOver

使用 `useDroppable` hook 返回的 `isOver` 布林值來更改當可拖曳元素拖曳到您的可放置容器上方時顯示的外觀或內容。

#### over

如果您想響應可拖曳項目被拖曳到不同的可放置容器上方來更改可放置的外觀，請檢查 `over` 值是否已定義。根據您的使用案例，您還可以讀取可拖曳項目所在的其他可放置的 `id`，以對可放置元件的渲染輸出進行更改。
