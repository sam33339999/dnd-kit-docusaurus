---
id: overview
title: 概觀
sidebar_label: 概觀
---

import Link from '@docusaurus/Link';

# 概觀

**@dnd-kit** – 一個輕量、模組化、高效能、無障礙且可擴展的 React 拖放工具組。

## 功能特色

- **功能豐富：** 可客製化的碰撞檢測演算法、多重啟動器、拖曳覆蓋層、拖曳把手、自動捲動、限制條件，以及更多功能。
- **專為 React 建構：** 提供 `useDraggable` 和 `useDroppable` 等 Hook，不需要重新架構你的應用程式或建立額外的包裝 DOM 節點。
- **支援廣泛的使用情境：** 清單、網格、多重容器、巢狀 Context、不同大小的項目、虛擬化清單、2D 遊戲等等。
- **零相依且模組化：** 核心函式庫壓縮後約 10kb，沒有任何外部相依。它建立在 React 內建的狀態管理和 Context 之上，讓函式庫保持精簡。
- **內建多種輸入方式支援：** Pointer、滑鼠、觸控和鍵盤傳感器。
- **完全客製化且可擴展：** 客製每個細節 – 動畫、過渡效果、行為、樣式。建立自己的傳感器、碰撞檢測演算法、客製化按鍵綁定等等。
- **無障礙：** 內建鍵盤支援、合理的預設 ARIA 屬性、可客製化的螢幕閱讀器指令和即時區域。
- **效能：** 在設計時將效能放在首位，以支援絲般流暢的動畫。
- **預設套件：** 需要建立可排序的介面？試試 `@dnd-kit/sortable`，這是建立在 `@dnd-kit/core` 之上的輕量層。未來會有更多預設套件。

## 核心概念

**dnd-kit** 核心函式庫公開兩個主要概念：

- **[可拖曳元素](/docs/api-documentation/draggable)**
- **[可放置區域](/docs/api-documentation/droppable)**

使用 `useDraggable` 和 `useDroppable` Hook 來增強你現有的元件，或結合兩者來建立既可以拖曳又可以放置的元件。

使用 `<DndContext>` 提供者來處理事件並客製化可拖曳元素和可放置區域的行為。配置傳感器來處理不同的輸入方式。

使用 `<DragOverlay>` 元件來渲染一個可拖曳的覆蓋層，它從正常文件流中移除，並相對於視口定位。

<Link to="/docs/introduction/getting-started">查看我們的快速入門指南以開始使用</Link>

### 可擴展性

可擴展性是 **dnd-kit** 的核心。它被設計為精簡且可擴展。它內建了大多數人大多時候需要的功能，並提供擴展點來在 `@dnd-kit/core` 之上建構其餘部分。

**dnd-kit** 可擴展性程度的一個典型範例是 Sortable 預設套件，它是使用 `@dnd-kit/core` 公開的擴展點所建立的。

主要的擴展點包括：

- [傳感器](/docs/api-documentation/sensors)
- [修飾器](/docs/api-documentation/modifiers)
- [自訂碰撞檢測演算法](/docs/api-documentation/context-provider/collision-detection-algorithms)

### 無障礙

建立每個人都能使用的拖放介面並不容易，需要仔細的考慮。

`@dnd-kit/core` 函式庫提供了許多起點來幫助你讓拖放介面變得無障礙：

- [鍵盤支援](/docs/api-documentation/sensors/keyboard) - 開箱即用
- [可客製化的螢幕閱讀器指令](/docs/guides/accessibility#screen-reader-instructions) - 說明如何與可拖曳項目互動
- [可客製化的即時區域更新](/docs/guides/accessibility#screen-reader-announcements-using-live-regions) - 為螢幕閱讀器即時提供可拖曳和可放置元素目前狀態的通知
- [合理的屬性預設值](/docs/api-documentation/draggable#attributes) - 傳遞給可拖曳元素的合理屬性

<Link to="/docs/guides/accessibility">查看我們的無障礙指南</Link>，以了解更多關於如何讓你的拖放介面對每個人都無障礙。

### 架構

與許多拖放函式庫不同，**dnd-kit** **刻意不**建立在 HTML5 Drag and drop API 之上。這是一個經過深思熟慮的架構決策，當然也有取捨，在使用前應該了解。對於大多數網頁應用程式，我們認為收益大於取捨。

HTML5 Drag and drop API 有一些嚴重的**限制**。它不支援觸控裝置，這意味著建立在它之上的函式庫需要公開完全不同的實作來支援觸控裝置。這通常會增加程式碼庫的複雜度和函式庫的整體套件大小。此外，它需要一些變通方法來實作常見的使用情境，例如客製化拖曳預覽、將拖曳限制在特定軸向或容器邊界，或在拖曳項目被拾取時製作動畫。

不使用 HTML5 Drag and drop API 的主要**取捨**是無法從桌面或視窗之間拖曳。如果你想到的拖放使用情境涉及這類功能，你絕對應該使用建立在 HTML5 Drag and drop API 之上的函式庫。我們強烈推薦查看 [react-dnd](https://github.com/react-dnd/react-dnd/)，這是一個具有原生 HTML5 Drag and drop 後端的 React 函式庫。

### 效能

#### 最小化 DOM 變更

**dnd-kit** 讓你在不需要每次項目需要變換位置時變更 DOM 的情況下建立拖放介面。

這之所以可能，是因為 **dnd-kit** 會在啟動拖曳作業時延遲計算並儲存可放置容器的初始位置和 client rects。這些位置會傳遞給使用 `useDraggable` 和 `useDroppable` 的元件，讓你可以在拖曳作業進行時計算項目的新位置，並使用不會觸發重繪的高效能 CSS 屬性（例如 `translate3d` 和 `scale`）將它們移動到新位置。有關如何實現此功能的範例，請查看 `@dnd-kit/sortable` 函式庫公開的排序策略實作。

這並不是說你不能在拖曳時變更 DOM 中項目的位置，這是**被支援的**，有時也是不可避免的。在某些情況下，在將項目移動到 DOM 中之前，你無法事先知道項目的新位置和版面配置。只要知道這些在拖曳時對 DOM 的變更是非常耗費的，會導致重繪，所以如果可能的話，偏好使用 `translate3d` 和 `scale` 來計算新位置。

#### 合成事件

傳感器對所有傳感器的啟動事件使用 `SyntheticEvent` 監聽器，這比手動為每個個別可拖曳節點新增事件監聽器有更好的效能。
