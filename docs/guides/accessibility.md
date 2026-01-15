---
id: accessibility
title: 無障礙
sidebar_label: 無障礙
---

# 無障礙指南

## 鍵盤支援

@dnd-kit 透過 Keyboard sensor 提供內建的鍵盤支援：

```tsx
import {KeyboardSensor} from '@dnd-kit/core';

const keyboardSensor = useSensor(KeyboardSensor, {
  coordinateGetter: sortableKeyboardCoordinates,
});
```

## ARIA 屬性

Hook 會自動設定適當的 ARIA 屬性：

- `role="button"`
- `tabindex="0"`
- `aria-roledescription="draggable"`
- `aria-pressed`（當拖曳時）

## Screen Reader Instructions

## 螢幕閱讀器指令

客製化螢幕閱讀器通知：

```tsx
<Announcements
  active={activeId}
  announcements={{
    onDragStart(id) {
      return `已拾取 ${id}`;
    },
    onDragOver(id, overId) {
      return `將 ${id} 移至 ${overId} 上方`;
    },
    onDragEnd(id, overId) {
      return `已將 ${id} 放置於 ${overId} 上`;
    },
  }}
/>
```

## Screen Reader Announcements Using Live Regions

## 即時區域

使用即時區域進行即時更新：

```tsx
<DragOverlay>
  <div role="status" aria-live="assertive">
    {activeId ? `正在拖曳 ${activeId}` : null}
  </div>
</DragOverlay>
```

## 無障礙最佳實踐

### 鍵盤導航

確保所有可拖曳元素都可以透過鍵盤存取：

- 使用 `tabindex="0"` 讓元素可聚焦
- 提供清晰的視覺回饋以指示焦點狀態
- 支援標準的鍵盤導航模式（Tab、方向鍵等）

### 語意化 HTML

使用適當的 HTML 元素和 ARIA 屬性：

```tsx
<button
  ref={setNodeRef}
  {...attributes}
  {...listeners}
  aria-label="可拖曳項目"
>
  拖曳我
</button>
```

### 螢幕閱讀器通知

提供清晰的語音反饋：

```tsx
const announcements = {
  onDragStart({active}) {
    return `已拾取 ${active.id}`;
  },
  onDragOver({active, over}) {
    return `將 ${active.id} 移至 ${over?.id || '未知位置'} 上方`;
  },
  onDragEnd({active, over}) {
    return over ? `已將 ${active.id} 放置於 ${over.id}` : `已取消拖曳 ${active.id}`;
  },
  onDragCancel({active}) {
    return `已取消拖曳 ${active.id}`;
  },
};
```

### 焦點管理

確保在拖曳操作期間正確管理焦點：

- 拖曳開始時，焦點應保持在可拖曳元素上
- 拖曳結束後，焦點應返回到可拖曳元素
- 避免在拖曳期間意外移動焦點

## 測試無障礙

使用以下工具測試您的拖放介面的無障礙性：

- **螢幕閱讀器**：NVDA（Windows）、VoiceOver（macOS）、JAWS
- **鍵盤導航**：確保所有操作都可透過鍵盤完成
- **ARIA 驗證工具**：使用瀏覽器擴充功能檢查 ARIA 屬性
- **自動化測試**：使用 axe-core 或類似工具

## 範例

查看以下範例以了解如何在真實場景中實作無障礙功能：

- 基本拖放無障礙
- 可排序清單無障礙
- 虛擬化清單無障礙
