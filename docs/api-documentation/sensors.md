---
id: sensors
title: 傳感器
sidebar_label: 傳感器概觀
---

# 傳感器

傳感器是一種用於偵測不同輸入方法的抽象，以便啟動拖曳操作、響應移動以及結束或取消操作。

## Concepts

## 概念

### Activators

### 啟動器

傳感器可以定義一個或多個啟動事件。啟動事件使用 React [SyntheticEvent 監聽器](https://reactjs.org/docs/events.html)，這比手動為每個個別可拖曳節點添加事件監聽器有更好的效能。

當偵測到其中一個啟動事件時，傳感器就會被初始化。

### 內建傳感器

內建的傳感器有：

- [Pointer](/docs/api-documentation/sensors/pointer)
- [Mouse](/docs/api-documentation/sensors/mouse)
- [Touch](/docs/api-documentation/sensors/touch)
- [Keyboard](/docs/api-documentation/sensors/keyboard)

### 自訂傳感器

如果有必要，您也可以實作自訂傳感器來響應其他輸入，或者內建傳感器不符合您的需求。如果您建構了自訂傳感器並且認為其他人可以受益，請不要猶豫開啟 RFC pull request。

## 生命週期

傳感器的生命週期如下：

1. 偵測到啟動事件，如果事件符合條件，則初始化傳感器類別。
2. 傳感器在初始化時手動將新監聽器附加到輸入方法。
3. 一旦滿足約束條件，傳感器分發拖曳開始事件。
4. 傳感器響應輸入分發拖曳移動事件。
5. 傳感器分發拖曳結束或拖曳取消事件。
6. 傳感器被拆除並清理手動附加的事件監聽器。

從實作的角度來看，傳感器是[類別](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)。

它們是基於類別的而不是 hooks，因為它們需要同步實例化以立即響應使用者互動，並且必須能夠條件性地調用它們。

## Hooks

### useSensor

預設情況下，`DndContext` 使用 [Pointer](/docs/api-documentation/sensors/pointer) 和 [Keyboard](/docs/api-documentation/sensors/keyboard) 傳感器。

如果您想使用其他傳感器，例如 Mouse 和 Touch 傳感器，請使用 `useSensor` hook 分別初始化這些傳感器以及您想使用的選項：

```tsx
import {MouseSensor, TouchSensor, useSensor} from '@dnd-kit/core';

function App() {
  const mouseSensor = useSensor(MouseSensor, {
    // 要求滑鼠移動 10 像素後才啟動
    activationConstraint: {
      distance: 10,
    },
  });

  const touchSensor = useSensor(TouchSensor, {
    // 按下延遲 250ms，容許 5px 的移動
    activationConstraint: {
      delay: 250,
      tolerance: 5,
    },
  });
}
```

### useSensors

當使用 `useSensor` 初始化傳感器時，請確保在將傳感器傳遞給 `DndContext` 之前先將它們傳遞給 `useSensors`：

```tsx
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';

function App() {
  const mouseSensor = useSensor(MouseSensor);
  const touchSensor = useSensor(TouchSensor);
  const keyboardSensor = useSensor(KeyboardSensor);

  const sensors = useSensors(
    mouseSensor,
    touchSensor,
    keyboardSensor,
  );

  return (
    <DndContext sensors={sensors}>
      {/* ... */}
    </DndContext>
  )
}
```

在文件的其他範例中，您可能還會看到不使用中間變數初始化的傳感器，這與上面的語法等效：

```tsx
import {
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';

function App() {
  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor),
  );

  return (
    <DndContext sensors={sensors}>
      {/* ... */}
    </DndContext>
  )
}
```
