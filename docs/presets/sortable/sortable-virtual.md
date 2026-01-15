---
id: sortable-virtual
title: 虛擬化清單
sidebar_label: 虛擬化清單
---

# 虛擬化清單

@dnd-kit/sortable 可與虛擬化清單函式庫一起使用。

## react-window 範例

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
  );
}
```

## 虛擬化可排序項目

```tsx
function SortableItem({id, virtualItem}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({id});

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: `${virtualItem.size}px`,
    transform: `translateY(${virtualItem.start}px)`,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {id}
    </div>
  );
}
```

## 最佳實踐

1. **使用絕對定位**：虛擬化項目應使用絕對定位
2. **計算位置**：使用虛擬項目的 `start` 屬性來定位
3. **最佳化效能**：僅渲染可見項目
4. **估計大小**：提供準確的大小估計以避免跳動

## 常見問題

### Q: 為什麼項目位置不對？

A: 確保正確結合 transform 和虛擬項目的位置：

```tsx
const style = {
  transform: `translate3d(0, ${virtualItem.start}px, 0) ` +
              CSS.Transform.toString(transform),
};
```

### Q: 如何處理動態高度？

A: 使用 `measureElement` 來測量項目高度：

```tsx
const virtualizer = useVirtualizer({
  count: items.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 50,
  measureElement: (element) => {
    // 返回實際測量的高度
    return element.getBoundingClientRect().height;
  },
});
```
