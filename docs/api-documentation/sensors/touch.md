---
id: touch
title: Touch Sensor
sidebar_label: 觸控傳感器
---

# Touch 傳感器

Touch 傳感器響應 [Touch events](https://developer.mozilla.org/en-US/docs/Web/API/Touch_events)。Touch events 提供解釋觸控螢幕或觸控板上手指或觸控筆活動的能力。

## 啟動器

觸控啟動器是 `onTouchStart` 事件處理器。如果 [event.touches](https://developer.mozilla.org/en-US/docs/Web/API/TouchEvent/touches) 屬性中不超過一個觸控，則 Touch 傳感器會被初始化。

## 啟動約束

與 [Pointer](/docs/api-documentation/sensors/pointer) 傳感器一樣，Touch 傳感器有兩個啟動約束：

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

`distance` 屬性表示觸控輸入需要移動的距離（以像素為單位），然後才會發出拖曳開始事件。

### Delay

延遲約束遵循以下介面：

```tsx
interface DelayConstraint {
  delay: number;
  tolerance: number;
}
```

`delay` 屬性表示可拖曳項目需要被觸控輸入按住的持續時間（以毫秒為單位），然後才會發出拖曳開始事件。

`tolerance` 屬性表示在拖曳操作中止之前可容許的移動距離（以像素為單位）。如果在延遲期間移動手指或觸控筆並且容許值設置為零，拖曳操作將立即中止。如果設置了更高的容許值，例如容許 5 像素，則只有在延遲期間手指移動超過 5 像素時才會中止操作。

此屬性對於觸控輸入特別有用，因為在使用延遲約束時應考慮一些容許值，因為觸控輸入不如滑鼠輸入精確。

## 建議

### touch-action

我們強烈建議您為所有可拖曳元素指定 `touch-action` CSS 屬性。

> **touch-action** CSS 屬性設置觸控螢幕使用者如何操作元素的區域（例如，透過瀏覽器內建的縮放功能）。來源：[MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action)

一般來說，當使用 Touch 傳感器時，我們建議您將可拖曳元素的 `touch-action` 屬性設置為 `manipulation`。

:::info 資訊
Touch 事件沒有 Pointer 事件的相同限制，並且可以在 `touchmove` 事件中阻止頁面捲動。
:::

## 使用方法

```tsx
import {TouchSensor, useSensor} from '@dnd-kit/core';

const touchSensor = useSensor(TouchSensor, {
  activationConstraint: {
    delay: 250,
    tolerance: 5,
  },
});
```
