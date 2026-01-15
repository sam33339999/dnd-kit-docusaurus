---
id: pointer
title: Pointer Sensor
sidebar_label: Pointer 傳感器
---

# Pointer 傳感器

Pointer 傳感器響應 [Pointer events](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)。如果沒有定義任何傳感器，它是 [DndContext](/docs/api-documentation/context-provider) 提供者使用的預設傳感器之一。

> Pointer events 是為指向設備觸發的 DOM 事件。它們被設計為創建單一 DOM 事件模型來處理指向輸入設備，例如滑鼠、筆/觸控筆或觸控（例如一個或多個手指）。
>
> 指標是一種與硬體無關的設備，可以定位一組特定的螢幕座標。為指標創建單一事件模型可以簡化網站和應用程式的創建，並無論使用者的硬體如何都能提供良好的使用者體驗。
>
> – 來源：[MDN](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events)

## 啟動器

指標啟動器是 `onPointerDown` 事件處理器。如果指標事件是由[主要指標](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events#Determining_the_Primary_Pointer)觸發的，則 Pointer 傳感器會被初始化。

對於滑鼠只有一個指標，所以它總是主要指標。對於觸控輸入，如果使用者在沒有其他活動觸控的情況下觸摸螢幕，則指標被視為主要指標。對於筆和觸控筆輸入，如果使用者的筆在沒有其他活動筆接觸螢幕的情況下最初接觸螢幕，則指標被視為主要指標。

## 啟動約束

Pointer 傳感器有兩個啟動約束：

- 距離約束
- 延遲約束

這些啟動約束是互斥的，不能同時使用。

### Distance

距離約束遵循以下介面：

```tsx
interface DistanceConstraint {
  distance: number;
}
```

`distance` 屬性表示指標需要移動的距離（以像素為單位），然後才會發出拖曳開始事件。

### Delay

延遲約束遵循以下介面：

```tsx
interface DelayConstraint {
  delay: number;
  tolerance: number;
}
```

`delay` 屬性表示可拖曳項目需要被主要指標按住的持續時間（以毫秒為單位），然後才會發出拖曳開始事件。

`tolerance` 屬性表示在拖曳操作中止之前可容許的移動距離（以像素為單位）。如果在延遲期間移動指標並且容許值設置為零，拖曳操作將立即中止。如果設置了更高的容許值，例如容許 5 像素，則只有在延遲期間指標移動超過 5 像素時才會中止操作。

此屬性對於觸控輸入特別有用，因為在使用延遲約束時應考慮一些容許值，因為觸控輸入不如滑鼠輸入精確。

## 建議

### touch-action

我們強烈建議您為所有可拖曳元素指定 `touch-action` CSS 屬性。

> **touch-action** CSS 屬性設置觸控螢幕使用者如何操作元素的區域（例如，透過瀏覽器內建的縮放功能）。來源：[MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action)

一般來說，我們建議您將可拖曳元素的 `touch-action` 屬性設置為 `none`，以防止在行動裝置上捲動。

:::warning 警告
對於 [Pointer Events](/docs/api-documentation/sensors/pointer)，在與可拖曳元素互動時，無法從指標事件監聽器阻止觸控裝置上瀏覽器的預設行為。使用 `touch-action: none;` 是唯一可靠地防止指標事件捲動的方法。
:::

如果您的可拖曳項目是可捲動清單的一部分，我們建議您使用拖曳把手並僅為拖曳把手將 `touch-action` 設置為 `none`，以便清單的內容仍然可以捲動，但從拖曳把手啟動拖曳不會捲動頁面。

:::info 資訊
如果上述建議不適合您的使用案例，我們建議您同時使用 [Mouse](/docs/api-documentation/sensors/mouse) 和 [Touch](/docs/api-documentation/sensors/touch) 傳感器，因為 Touch 事件沒有 Pointer 事件的相同限制，並且可以在 `touchmove` 事件中阻止頁面捲動。
:::

一旦 `pointerdown` 或 `touchstart` 事件被啟動，對 `touch-action` 值的任何更改都將被忽略。在指標或觸控事件被啟動後，以程式方式將元素的 `touch-action` 值從 `auto` 更改為 `none` 將不會導致使用者代理中止或抑制該事件的任何預設行為，只要該指標處於活動狀態（更多詳細資訊，請參閱 [Pointer Events Level 2 Spec](https://www.w3.org/TR/pointerevents2/#determining-supported-touch-behavior)）。

## 使用方法

```tsx
import {PointerSensor, useSensor} from '@dnd-kit/core';

const pointerSensor = useSensor(PointerSensor, {
  activationConstraint: {
    distance: 10,
  },
});
```
