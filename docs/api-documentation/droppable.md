---
id: droppable
title: Droppable
sidebar_label: Droppable
---

# Droppable

使用 `useDroppable` hook 來設定 DOM 節點作為可放置區域，[可拖曳](/docs/api-documentation/draggable) 元素可以放置在其上方。

## 使用方法

`useDroppable` hook 對您應該如何建構應用程式沒有強制要求。

但至少，您需要將 `useDroppable` hook 返回的 `setNodeRef` 函數傳遞給一個 DOM 元素，以便它可以註冊底層 DOM 節點並追蹤它，以偵測與其他可拖曳元素的碰撞和相交。

:::info 資訊
如果您對 `ref` 的概念不熟悉，我們建議您先查看 React 文件網站上的 [Refs and the DOM 文章](https://reactjs.org/docs/refs-and-the-dom.html#adding-a-ref-to-a-dom-element)。
:::

```tsx
import {useDroppable} from '@dnd-kit/core';

function Droppable() {
  const {setNodeRef} = useDroppable({
    id: 'unique-id',
  });

  return (
    <div ref={setNodeRef}>
      {/* 在此處渲染任何您喜歡的內容 */}
    </div>
  );
}
```

您可以設定任意數量的可放置容器，只需確保它們都有唯一的 `id`，以便可以區分它們。但是，每個可放置區域需要有自己唯一的節點，因此請確保您不要嘗試將單個可放置區域連接到多個 refs。

要設定多個可放置目標，只需根據需要多次使用 `useDroppable` hook。

```tsx
function MultipleDroppables() {
  const {setNodeRef: setFirstDroppableRef} = useDroppable({
    id: 'droppable-1',
  });
  const {setNodeRef: setSecondDroppableRef} = useDroppable({
    id: 'droppable-2',
  });

  return (
    <section>
      <div ref={setFirstDroppableRef}>
        {/* 在此處渲染任何您喜歡的內容 */}
      </div>
      <div ref={setSecondDroppableRef}>
        {/* 在此處渲染任何您喜歡的內容 */}
      </div>
    </section>
  );
}
```

如果您需要動態渲染可放置容器列表，我們建議您建立一個可重複使用的 Droppable 元件並根據需要多次渲染該元件：

```tsx
function Droppable(props) {
  const {setNodeRef} = useDroppable({
    id: props.id,
  });

  return (
    <div ref={setNodeRef}>
      {props.children}
    </div>
  );
}

function MultipleDroppables() {
  const droppables = ['1', '2', '3', '4'];

  return (
    <section>
      {droppables.map((id) => (
        <Droppable id={id} key={id}>
          可放置容器 id: ${id}
        </Droppable>
      ))}
    </section>
  );
}
```

有關 `useDroppable` hook 的更多詳細用法，請參閱 API 文件部分：

[useDroppable](/docs/api-documentation/droppable/usedroppable)
