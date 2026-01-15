---
id: collision-detection-algorithms
title: Collision Detection Algorithms
sidebar_label: 碰撞檢測
---

# 碰撞檢測演算法

@dnd-kit 提供了多種內建的碰撞檢測演算法。

## 演算法

### closest-center

尋找中心點最接近可拖曳項目中心點的可放置容器。

### closest-corners

尋找角落點最接近可拖曳項目角落點的可放置容器。

### pointerWithin

檢查指標是否在可放置項目的邊界內。

### rectangle-intersection

檢查可拖曳項目與可放置項目的矩形是否相交。

## 自訂演算法

您可以建立自訂的碰撞檢測演算法：

```tsx
const customCollisionDetection: CollisionDetection = args => {
  // 您的自訂邏輯
  return collisions;
};
```
