---
id: installation
title: 安裝
sidebar_label: 安裝
---

# 安裝

若要開始使用 **@dnd-kit**，請透過 `npm` 或 `yarn` 安裝核心函式庫：

```bash
npm install @dnd-kit/core
```

您也需要確保已安裝 peer dependencies。您的專案中可能已經安裝了 `react` 和 `react-dom`，但如果沒有，請確保安裝它們：

```bash
npm install react react-dom
```

## 其他套件

**@dnd-kit** 是一個 monorepo。根據您的需求，您可能還想安裝 `@dnd-kit` 命名空間下的其他子套件。

### Modifiers

Modifiers 讓您可以動態修改傳感器偵測到的移動座標。它們可用於廣泛的使用情境，例如：

- 限制移動到單一軸向
- 限制移動到可拖曳節點容器的邊界矩形
- 限制移動到可拖曳節點捲動容器的邊界矩形
- 套用阻力或限制移動

modifiers repository 包含許多有用的 modifiers，可以套用在 `DndContext` 以及 `DraggableClone` 上。

要開始使用 modifiers，請透過 yarn 或 npm 安裝 modifiers 套件：

```bash
npm install @dnd-kit/modifiers
```

### Sortable

`@dnd-kit/core` 套件提供了您從頭開始建立可排序介面所需的所有建構區塊，但幸好您不需要這麼做。

如果您計劃建立可排序的介面，我們強烈建議您試試 `@dnd-kit/sortable`，這是建立在 `@dnd-kit/core` 之上的輕量層，並經過最佳化以建立絲般流暢、靈活且無障礙的可排序介面。

```bash
npm install @dnd-kit/sortable
```

## 開發版本

每個合併到 @dnd-kit main branch 的 commit 都會觸發一個開發版本發布到 npm 的 `next` 標籤下。

若要在正式發布前嘗試開發版本，請使用 `@next` 標籤安裝您打算使用的每個 @dnd-kit 套件：

```bash
npm install @dnd-kit/core@next @dnd-kit/sortable@next
```

開發版本可能不穩定，如果您打算在生產環境中使用它們，我們建議您鎖定到特定的開發版本。
