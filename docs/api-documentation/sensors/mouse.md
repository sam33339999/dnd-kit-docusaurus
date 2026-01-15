---
id: mouse
title: Mouse Sensor
sidebar_label: 滑鼠傳感器
---

# Mouse 傳感器

Mouse 傳感器響應 [Mouse events](https://developer.mozilla.org/en-US/docs/Web/API/MouseEvent)。Mouse events 代表由於使用者與指向設備（如滑鼠）互動而發生的事件。

## 啟動器

滑鼠啟動器是 `onMouseDown` 事件處理器。如果滑鼠按下事件是由滑鼠左鍵觸發的，則 Mouse 傳感器會被初始化。

## 啟動約束

與 [Pointer](/docs/api-documentation/sensors/pointer) 傳感器一樣，Mouse 傳感器有兩個啟動約束：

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

`distance` 屬性表示滑鼠需要移動的距離（以像素為單位），然後才會發出拖曳開始事件。

### Delay

延遲約束遵循以下介面：

```tsx
interface DelayConstraint {
  delay: number;
  tolerance: number;
}
```

`delay` 屬性表示可拖曳項目需要被滑鼠按住的持續時間（以毫秒為單位），然後才會發出拖曳開始事件。

`tolerance` 屬性表示在拖曳操作中止之前可容許的移動距離（以像素為單位）。如果在延遲期間移動滑鼠並且容許值設置為零，拖曳操作將立即中止。如果設置了更高的容許值，例如容許 5 像素，則只有在延遲期間滑鼠移動超過 5 像素時才會中止操作。

## 使用方法

```tsx
import {MouseSensor, useSensor} from '@dnd-kit/core';

const mouseSensor = useSensor(MouseSensor, {
  activationConstraint: {
    distance: 10,
  },
});
```
