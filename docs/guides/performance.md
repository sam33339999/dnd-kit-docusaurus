---
id: performance
title: 效能
sidebar_label: 效能
---

# 效能指南

## 最小化 DOM 變更

@dnd-kit 在不變更 DOM 的情況下計算位置：

```tsx
const {transform} = useSortable({id});

const style = {
  transform: CSS.Transform.toString(transform),
  // 沒有 layout thrashing！
};
```

### 為什麼這很重要？

在拖曳時變更 DOM 會觸發重繪，這會導致：

- **Layout thrashing**：頻繁的讀取和寫入 layout 會導致效能下降
- **重繪成本**：瀏覽器需要重新計算整個頁面的 layout
- **動畫延遲**：重繪會導致動畫不流暢

使用 CSS Transform 可以避免這些問題，因為：

1. Transform 不會觸發 layout 計算
2. Transform 通常由 GPU 加速
3. Transform 不會影響其他元素的位置

## 使用 translate3d

始終使用 `translate3d` 以獲得 GPU 加速：

```tsx
const style = {
  transform: `translate3d(${x}px, ${y}px, 0)`,
};
```

### GPU 加速的好處

- **硬體加速**：使用 GPU 而不是 CPU 進行轉換
- **流暢動畫**：達到 60fps 的流暢動畫
- **降低 CPU 使用率**：解放 CPU 用於其他任務

### 最佳實踐

```tsx
// 好的做法 - 使用 translate3d
const style = {
  transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
};

// 更好的做法 - 使用 CSS.Transform.toString
import {CSS} from '@dnd-kit/utilities';

const style = {
  transform: CSS.Transform.toString(transform),
};
```

## 記憶體化

記憶體化昂貴的計算：

```tsx
const sensors = useSensors(
  useSensor(PointerSensor),
  useSensor(KeyboardSensor)
);
```

### useSensors 記憶體化

```tsx
// 在元件外部定義 sensor 配置
const sensorConfig = {
  // 鍵盤座標 getter
  coordinateGetter: sortableKeyboardCoordinates,
};

function App() {
  // 使用 useSensors 記憶體化 sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, sensorConfig)
  );

  return (
    <DndContext sensors={sensors}>
      {/* ... */}
    </DndContext>
  );
}
```

### 記憶體化事件處理器

```tsx
import {useCallback} from 'react';

function App() {
  const handleDragEnd = useCallback((event) => {
    // 處理拖曳結束
    const {active, over} = event;
    // ...
  }, []);

  return (
    <DndContext onDragEnd={handleDragEnd}>
      {/* ... */}
    </DndContext>
  );
}
```

## 虛擬化

對於大型清單，使用虛擬化：

### 推薦的虛擬化函式庫

- **@tanstack/react-virtual**：強大且靈活的虛擬化函式庫
- **react-window**：輕量級的虛擬化解決方案
- **react-virtual**：簡單易用的虛擬化工具

### 虛擬化範例

```tsx
import {useVirtualizer} from '@tanstack/react-virtual';

function VirtualSortableList() {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
  });

  return (
    <DndContext>
      <div ref={parentRef} style={{height: '400px', overflow: 'auto'}}>
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            position: 'relative',
          }}
        >
          {virtualizer.getVirtualItems().map(virtualItem => (
            <SortableItem
              key={items[virtualItem.index]}
              id={items[virtualItem.index]}
              virtualItem={virtualItem}
            />
          ))}
        </div>
      </div>
    </DndContext>
  );
}
```

## 減少重繪

### 使用 React.memo

```tsx
const DraggableItem = React.memo(function DraggableItem({id}) {
  const {attributes, listeners, setNodeRef, transform} = useDraggable({
    id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {id}
    </div>
  );
});
```

### 使用 useMemo

```tsx
function SortableItem({id}) {
  const {attributes, listeners, setNodeRef, transform, transition} =
    useSortable({id});

  const style = useMemo(
    () => ({
      transform: CSS.Transform.toString(transform),
      transition,
    }),
    [transform, transition]
  );

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {id}
    </div>
  );
}
```

## 偵測效能問題

### 使用 React DevTools Profiler

1. 開啟 React DevTools Profiler
2. 錄製拖曳操作
3. 檢查哪些元件重新渲染
4. 最佳化經常重新渲染的元件

### 使用 Chrome DevTools Performance

1. 開啟 Chrome DevTools
2. 切換到 Performance 標籤
3. 錄製拖曳操作
4. 分析火焰圖以找出效能瓶頸

### 效能指標

目標指標：

- **幀率**：維持 60fps（16.67ms 每幀）
- **輸入延遲**：少於 100ms
- **首次繪製**：少於 1 秒

## 最佳實踐總結

1. **使用 CSS Transform** 而非改變 DOM 結構
2. **使用 translate3d** 以啟用 GPU 加速
3. **記憶體化**昂貴的計算和事件處理器
4. **虛擬化**大型清單
5. **減少不必要的重繪**
6. **監控效能**並持續最佳化
