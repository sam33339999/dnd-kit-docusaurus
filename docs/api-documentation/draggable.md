---
id: draggable
title: Draggable
sidebar_label: Draggable
---

# Draggable

使用 `useDraggable` hook 將 DOM 節點變成可以被拾取、移動和放置到 [可放置](/docs/api-documentation/droppable) 容器上方的可拖曳來源。

## 使用方法

`useDraggable` hook 對您的應用程式應該如何建構沒有特別的要求。

### 節點 ref

但至少，您需要將 `useDraggable` hook 返回的 `setNodeRef` 函數傳遞給一個 DOM 元素，以便它可以存取底層 DOM 節點並追蹤它，以偵測與其他 [可放置](/docs/api-documentation/droppable) 元素的 [碰撞和相交](/docs/api-documentation/context-provider/collision-detection-algorithms)。

```tsx
import {useDraggable} from '@dnd-kit/core';
import {CSS} from '@dnd-kit/utilities';

function Draggable() {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id: 'unique-id',
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <button ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {/* 在此處渲染任何您喜歡的內容 */}
    </button>
  );
}
```

:::info 資訊
始終嘗試在您應用程式的語境中使用最 [語意化](https://developer.mozilla.org/en-US/docs/Glossary/Semantics) 的 DOM 元素。查看我們的 [無障礙指南](/docs/guides/accessibility) 以了解更多關於如何幫助為螢幕閱讀器提供更好的體驗。
:::

### 識別碼

`id` 參數是一個應該是唯一識別碼的字串，這意味著在給定的 [DndContext](/docs/api-documentation/context-provider) 提供者內不應該有其他可拖曳元素共用相同的識別碼。

### 監聽器

`useDraggable` hook 要求您將 `listeners` 附加到您想要成為啟動拖曳的 DOM 節點上。

雖然我們可以手動將這些監聽器附加到提供給 `setNodeRef` 的節點，但強制消費者手動附加監聽器實際上有許多關鍵優勢。

#### 靈活性

雖然許多拖放函式庫需要公開「拖曳把手」的概念，但使用 `useDraggable` hook 建立拖曳把手就像手動將監聽器附加到與可拖曳來源 DOM 節點不同的 DOM 元素一樣簡單：

```tsx
import {useDraggable} from '@dnd-kit/core';

function Draggable() {
  const {attributes, listeners, setNodeRef} = useDraggable({
    id: 'unique-id',
  });

  return (
    <div ref={setNodeRef}>
      {/* 其他不會啟動拖曳的內容 */}
      <button {...listeners} {...attributes}>拖曳把手</button>
    </div>
  );
}
```

:::info 資訊
當將監聽器附加到與可拖曳節點不同的元素時，請確保您也將屬性附加到具有監聽器的同一個節點上，以便它仍然是 [無障礙的](/docs/guides/accessibility)。
:::

如果這在您應用程式的語境中有意義，您甚至可以有多個拖曳把手：

```tsx
import {useDraggable} from '@dnd-kit/core';

function Draggable() {
  const {attributes, listeners, setNodeRef} = useDraggable({
    id: 'unique-id',
  });

  return (
    <div ref={setNodeRef}>
      <button {...listeners} {...attributes}>拖曳把手 1</button>
      {/* 其他不會啟動拖曳的內容 */}
      <button {...listeners} {...attributes}>拖曳把手 2</button>
    </div>
  );
}
```

#### 效能

這種策略也意味著我們能夠使用 [React 合成事件](https://reactjs.org/docs/events.html)，這最終導致比手動將事件監聽器附加到每個個別節點更好的效能。為什麼？因為不需要為每個可拖曳 DOM 節點附加個別的事件監聽器，React 會在 `document` 上為我們監聽的每個事件類型附加一個事件監聽器。一旦點擊其中一個可拖曳節點，React 在 document 上的監聽器就會將 SyntheticEvent 分發回原始處理器。

### Transforms

### 轉換

為了實際看到您的可拖曳項目在螢幕上移動，您需要使用 CSS 移動該項目。您可以使用內聯樣式、CSS 變數，甚至 CSS-in-JS 函式庫將 `transform` 屬性作為 CSS 傳遞給您的可拖曳元素。

:::success 效能提示
基於效能考量，我們強烈建議您使用 **transform** CSS 屬性在螢幕上移動您的可拖曳項目，因為其他位置屬性如 **top**、**left** 或 **margin** 可能會導致昂貴的重繪。了解更多關於 [CSS transforms](https://developer.mozilla.org/en-US/docs/Web/CSS/transform)。
:::

在項目開始被拖曳後，`transform` 屬性將被填充您在螢幕上移動該項目所需的 `translate` 座標。`transform` 物件遵循以下形狀：

```tsx
{x: number, y: number, scaleX: number, scaleY: number}
```

`x` 和 `y` 座標代表您的可拖曳元素自開始被拖曳以來的原點增量。

`scaleX` 和 `scaleY` 屬性代表被拖曳項目與它當前所在的可放置容器之間的大小差異。這對於建立可拖曳項目需要適應它當前所在的可放置容器大小的介面很有用。

`CSS` 輔助工具完全是可選的；它是用於生成 [CSS transform](https://developer.mozilla.org/en-US/docs/Web/CSS/transform) 字串的便利輔助工具，等同於手動構建字串：

```tsx
CSS.Translate.toString(transform) === `translate3d(${translate.x}, ${translate.y}, 0)`
```

### Attributes

### 屬性

`useDraggable` hook **提供**一組可拖曳項目的合理預設屬性。我們建議您將這些附加到您正在附加可拖曳監聽器的 HTML 元素上。

我們鼓勵您手動附加您認為在您應用程式語境中有意義的屬性，而不是在不考慮是否這樣做有意義的情況下使用它們。

例如，如果您要附加 `useDraggable` 監聽器的 HTML 元素已經是一個語意化的 `button`，雖然這樣做沒有害處，但不需要添加 `role="button"` 屬性，因為這已經是預設角色。

| 屬性 | 預設值 | 描述 |
|------|--------|------|
| `role` | `"button"` | 如果可能的話，我們建議您為您計劃附加可拖曳監聽器的 DOM 元素使用語意化的 `<button>` 元素。如果不可能，請確保您包含 `role="button"` 屬性，這是預設值。 |
| `tabIndex` | `"0"` | 為了讓您的可拖曳元素接收鍵盤焦點，如果它們不是本來的互動元素（例如 HTML button 元素），它們需要將 tabindex 屬性設定為 0。因此，useDraggable hook 預設會設定 `tabindex="0"` 屬性。 |
| `aria-roledescription` | `"draggable"` | 雖然 draggable 是一個合理的預設值，但我們建議您將此值客製化為適合您正在建立的使用情境的值。 |
| `aria-describedby` | `"DndContext-[uniqueId]"` | 每個可拖曳項目都提供一個唯一的 aria-describedby ID，指向可拖曳項目接收焦點時要讀出的 [螢幕閱讀器指令](/docs/api-documentation/context-provider#screen-reader-instructions)。 |

要了解有關使可拖曳介面無障礙的最佳實踐的更多資訊，請閱讀完整的無障礙指南：

[無障礙](/docs/guides/accessibility)

### 建議

#### touch-action

我們強烈建議您為所有可拖曳元素指定 `touch-action` CSS 屬性。

> **touch-action** CSS 屬性設定觸控螢幕使用者如何操作元素的區域（例如，透過瀏覽器內建的縮放功能）。來源：[MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action)

一般來說，我們建議您將可拖曳元素的 `touch-action` 屬性設定為 `none`，以防止在行動裝置上捲動。

:::info 資訊
對於 [Pointer Events](/docs/api-documentation/sensors/pointer)，沒有辦法在與可拖曳元素互動時從指標事件監聽器阻止觸控裝置上瀏覽器的預設行為。使用 `touch-action: none;` 是唯一可靠地防止指標事件捲動的方法。

此外，使用 `touch-action: none;` 目前是唯一可靠地在 iOS Safari 中防止 Touch 和 Pointer 事件捲動的方法。
:::

如果您的可拖曳項目是可捲動清單的一部分，我們建議您使用拖曳把手並僅為拖曳把手將 `touch-action` 設定為 `none`，以便清單的內容仍然可以捲動，但從拖曳把手啟動拖曳不會捲動頁面。

一旦 `pointerdown` 或 `touchstart` 事件被啟動，對 `touch-action` 值的任何更改都將被忽略。在指標或觸控事件被啟動後，以程式方式將元素的 `touch-action` 值從 `auto` 更改為 `none` 將不會導致使用者代理中止或抑制該事件的任何預設行為，只要該指標處於活動狀態（更多詳細資訊，請參閱 [Pointer Events Level 2 Spec](https://www.w3.org/TR/pointerevents2/#determining-supported-touch-behavior)）。

### Drag Overlay

`<DragOverlay>` 元件提供了一種渲染可拖曳覆蓋層的方法，該覆蓋層從正常文件流中移除並相對於視口定位。

要了解有關如何使用拖曳覆蓋層的更多資訊，請閱讀深入指南：

[Drag Overlay](/docs/api-documentation/draggable/drag-overlay)
