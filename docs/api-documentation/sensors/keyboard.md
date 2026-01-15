---
id: keyboard
title: Keyboard Sensor
sidebar_label: 鍵盤傳感器
---

# Keyboard 傳感器

Keyboard 傳感器響應 [Keyboard events](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent)。如果沒有定義任何傳感器，它是 [DndContext](/docs/api-documentation/context-provider) 提供者使用的預設傳感器之一。

:::warning 警告
為了讓 Keyboard 傳感器正常運作，接收 `useDraggable` [監聽器](/docs/api-documentation/draggable#監聽器)的啟動元素必須能夠接收焦點。要了解更多，請閱讀深入的[無障礙指南](/docs/guides/accessibility)。
:::

## 啟動器

鍵盤啟動器是 `onKeyDown` 事件處理器。如果 [event.code](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code) 屬性符合傳遞給 Keyboard 傳感器的 `keyboardCodes` 選項的其中一個啟動鍵，則 Keyboard 傳感器會被初始化。

預設情況下，啟動 Keyboard 傳感器的鍵是 `Space` 和 `Enter`。

## 選項

### Keyboard codes

此選項表示與拖曳 `start`、`cancel` 和 `end` 事件關聯的鍵。`keyboardCodes` 選項遵循以下介面：

```tsx
type KeyboardCode = KeyboardEvent['code'];

interface KeyboardCodes {
  start: KeyboardCode[];
  cancel: KeyboardCode[];
  end: KeyboardCode[];
}
```

預設值為：

```tsx
const defaultKeyboardCodes = {
  start: ['Space', 'Enter'],
  cancel: ['Escape'],
  end: ['Space', 'Enter'],
};
```

您可以自訂這些值，但請記住 [ARIA 的第三條規則](https://www.w3.org/TR/using-aria/#3rdrule)要求使用者必須能夠使用 `enter`（Windows 上）或 `return`（macOS 上）和 `space` 鍵來啟動與可拖曳小部件關聯的操作。要了解更多，請閱讀深入的[無障礙指南](/docs/guides/accessibility)。

請記住，如果您更新這些值，您還應該使用 `<DndContext>` 的 `screenReaderInstructions` prop 自訂螢幕閱讀器指令，因為螢幕閱讀器指令假設 Keyboard 傳感器使用預設的鍵盤快捷鍵初始化。

移動鍵盤代碼不是可自訂的選項，因為它們由[座標獲取器函數](#coordinates-getter)處理。要自訂它們，請編寫自訂座標獲取器函數。

### Coordinates getter

預設情況下，當在拖曳時按下任何方向鍵時，Keyboard 傳感器會在任何給定方向上移動 25 像素。

這是一個任意的合理預設值，可能適合也可能不適合您正在建構的使用案例。

`getNextCoordinates` 選項可用於定義自訂座標獲取器函數，該函數會傳遞最新的鍵盤 `event` 以及當前座標：

```tsx
function customCoordinatesGetter(event, args) {
  const {currentCoordinates} = args;
  const delta = 50;

  switch (event.code) {
    case 'Right':
      return {
        ...currentCoordinates,
        x: currentCoordinates.x + delta,
      };
    case 'Left':
      return {
        ...currentCoordinates,
        x: currentCoordinates.x - delta,
      };
    case 'Down':
      return {
        ...currentCoordinates,
        y: currentCoordinates.y + delta,
      };
    case 'Up':
      return {
        ...currentCoordinates,
        y: currentCoordinates.y - delta,
      };
  }

  return undefined;
}
```

雖然上面的範例相當簡單，但您可以建構複雜的座標獲取器來支援進階的使用案例。[Sortable](/docs/presets/sortable) 預設套件使用 `getNextCoordinates` 選項在 Keyboard 傳感器之上建構，並根據按下的方向鍵將活動可排序項目移動到其新索引。

### Scroll behavior

此選項表示滾動到新座標時應使用的[滾動行為](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo)。預設值是 `smooth`，這會導致滾動容器平滑地滾動到新座標。

另一個可能的值是 `auto`，這會導致滾動容器直接滾動到新座標，而不會有任何動畫。

## 使用方法

```tsx
import {KeyboardSensor, useSensor} from '@dnd-kit/core';

const keyboardSensor = useSensor(KeyboardSensor, {
  coordinateGetter: (event, {context}) => {
    // 自訂座標邏輯
  },
});
```

## 按鍵綁定

預設按鍵綁定：
- 方向鍵 - 移動
- Space - 拾取/放置
- Escape - 取消
