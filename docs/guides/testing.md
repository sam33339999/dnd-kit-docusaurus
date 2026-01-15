---
id: testing
title: 測試
sidebar_label: 測試
---

# 測試指南

## 使用 React Testing Library 測試

```tsx
import {render, screen, fireEvent} from '@testing-library/react';
import {DndContext} from '@dnd-kit/core';

test('可拖曳項目可以被拾取', async () => {
  const handleDragEnd = jest.fn();

  render(
    <DndContext onDragEnd={handleDragEnd}>
      <App />
    </DndContext>
  );

  const draggable = screen.getByRole('button', {name: /drag me/i});

  // 模擬拖曳
  fireEvent.pointerDown(draggable);
  fireEvent.pointerMove(draggable, {clientX: 10, clientY: 10});
  fireEvent.pointerUp(draggable);

  expect(handleDragEnd).toHaveBeenCalled();
});
```

## 測試工具

建立自訂測試工具：

```tsx
export function createPointerEvent(type, props) {
  return new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    ...props,
  });
}

// 測試中使用
test('拖曳到可放置區域', () => {
  const {container} = render(<App />);

  const draggable = container.querySelector('[data-id="draggable"]');
  const droppable = container.querySelector('[data-id="droppable"]');

  // 模擬拖曳操作
  fireEvent.pointerDown(draggable);
  fireEvent.pointerMove(draggable, {clientX: 100, clientY: 100});
  fireEvent.pointerUp(draggable);

  // 斷言
  expect(droppable).toContainElement(draggable);
});
```

## 測試 DndContext 事件

### 測試 onDragEnd

```tsx
test('onDragEnd 在放置時被呼叫', () => {
  const handleDragEnd = jest.fn();

  render(
    <DndContext onDragEnd={handleDragEnd}>
      <TestApp />
    </DndContext>
  );

  // 執行拖曳操作
  // ...

  expect(handleDragEnd).toHaveBeenCalledWith(
    expect.objectContaining({
      active: expect.objectContaining({
        id: 'test-id',
      }),
      over: expect.objectContaining({
        id: 'droppable-id',
      }),
    })
  );
});
```

### 測試 onDragStart

```tsx
test('onDragStart 在拾取時被呼叫', () => {
  const handleDragStart = jest.fn();

  render(
    <DndContext onDragStart={handleDragStart}>
      <TestApp />
    </DndContext>
  );

  const draggable = screen.getByTestId('draggable');

  fireEvent.pointerDown(draggable);

  expect(handleDragStart).toHaveBeenCalled();
});
```

### 測試 onDragMove

```tsx
test('onDragMove 在移動時被呼叫', () => {
  const handleDragMove = jest.fn();

  render(
    <DndContext onDragMove={handleDragMove}>
      <TestApp />
    </DndContext>
  );

  const draggable = screen.getByTestId('draggable');

  fireEvent.pointerDown(draggable);
  fireEvent.pointerMove(draggable, {clientX: 50, clientY: 50});

  expect(handleDragMove).toHaveBeenCalled();
});
```

## 測試可排序清單

```tsx
import {render, screen, fireEvent} from '@testing-library/react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

function SortableItem({id}) {
  const {attributes, listeners, setNodeRef, transform, transition} =
    useSortable({id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {id}
    </div>
  );
}

test('可排序項目可以被重新排序', () => {
  const items = ['Item 1', 'Item 2', 'Item 3'];
  const setItems = jest.fn();

  const {container} = render(
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={items}>
        {items.map(item => (
          <SortableItem key={item} id={item} />
        ))}
      </SortableContext>
    </DndContext>
  );

  // 模擬拖曳操作
  const item1 = container.querySelector('[data-id="Item 1"]');
  const item2 = container.querySelector('[data-id="Item 2"]');

  fireEvent.pointerDown(item1);
  fireEvent.pointerMove(item1, {clientX: 0, clientY: 100});
  fireEvent.pointerUp(item1);

  // 驗證順序已改變
  expect(handleDragEnd).toHaveBeenCalled();
});
```

## 測試鍵盤導航

```tsx
test('可以使用鍵盤重新排序項目', () => {
  render(
    <DndContext sensors={keyboardSensor}>
      <TestApp />
    </DndContext>
  );

  const item1 = screen.getByText('Item 1');

  // 模擬鍵盤輸入
  fireEvent.keyDown(item1, {key: ' '});
  fireEvent.keyDown(item1, {key: 'ArrowDown'});
  fireEvent.keyDown(item1, {key: ' '});

  // 驗證項目已移動
  expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('Item 2');
});
```

## 測試無障礙

```tsx
test('可拖曳項目具有正確的 ARIA 屬性', () => {
  render(<TestApp />);

  const draggable = screen.getByRole('button', {name: /drag me/i});

  expect(draggable).toHaveAttribute('aria-roledescription', 'draggable');
  expect(draggable).toHaveAttribute('tabindex', '0');
});
```

## 測試建議

1. **測試使用者行為**，而非實作細節
2. **使用真實的 DOM 事件**（pointer、keyboard）
3. **測試重要的互動**（拖曳、放置、重新排序）
4. **測試無障礙**（鍵盤導航、ARIA 屬性）
5. **使用測試工具函式** 來減少重複程式碼

## 常見問題

### Q: 如何測試 DragOverlay？

A: 使用 `act` 來確保非同步操作完成：

```tsx
import {act} from 'react-dom/test-utils';

test('DragOverlay 正確顯示', async () => {
  render(<TestApp />);

  const draggable = screen.getByTestId('draggable');

  await act(async () => {
    fireEvent.pointerDown(draggable);
  });

  expect(screen.queryByTestId('drag-overlay')).toBeInTheDocument();
});
```

### Q: 如何模擬觸控事件？

A: 使用 Pointer Events：

```tsx
fireEvent.pointerDown(element, {pointerType: 'touch'});
fireEvent.pointerMove(element, {
  pointerType: 'touch',
  clientX: 100,
  clientY: 100,
});
fireEvent.pointerUp(element, {pointerType: 'touch'});
```

### Q: 如何測試動畫？

A: 使用 jest fake timers 或跳過動畫測試：

```tsx
jest.useFakeTimers();

test('拖曳動畫', () => {
  render(<TestApp />);

  // ...執行拖曳

  act(() => {
    jest.advanceTimersByTime(1000);
  });

  // ...驗證結果
});
```
