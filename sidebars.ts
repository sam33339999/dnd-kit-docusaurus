import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  // 主要側邊欄 - 匹配 dnd-kit 的結構
  docsSidebar: [
    // 首頁 / Overview
    {
      type: 'doc',
      id: 'overview',
      label: '概觀',
    },

    // Introduction 分類
    {
      type: 'category',
      label: '簡介',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'introduction/installation',
          label: '安裝',
        },
        {
          type: 'doc',
          id: 'introduction/getting-started',
          label: '快速開始',
        },
      ],
    },

    // API Documentation 分類
    {
      type: 'category',
      label: 'API 文件',
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'DndContext',
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'api-documentation/context-provider',
              label: 'Context 提供者',
            },
            {
              type: 'doc',
              id: 'api-documentation/context-provider/collision-detection-algorithms',
              label: '碰撞檢測演算法',
            },
          ],
        },
        {
          type: 'category',
          label: 'Droppable',
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'api-documentation/droppable',
              label: 'useDroppable',
            },
            {
              type: 'doc',
              id: 'api-documentation/droppable/usedroppable',
              label: 'useDroppable API',
            },
          ],
        },
        {
          type: 'category',
          label: 'Draggable',
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'api-documentation/draggable',
              label: 'useDraggable',
            },
            {
              type: 'doc',
              id: 'api-documentation/draggable/drag-overlay',
              label: 'DragOverlay',
            },
          ],
        },
        {
          type: 'category',
          label: '傳感器',
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'api-documentation/sensors',
              label: '傳感器概觀',
            },
            {
              type: 'doc',
              id: 'api-documentation/sensors/keyboard',
              label: '鍵盤傳感器',
            },
            {
              type: 'doc',
              id: 'api-documentation/sensors/pointer',
              label: '指標傳感器',
            },
            {
              type: 'doc',
              id: 'api-documentation/sensors/mouse',
              label: '滑鼠傳感器',
            },
            {
              type: 'doc',
              id: 'api-documentation/sensors/touch',
              label: '觸控傳感器',
            },
          ],
        },
        {
          type: 'doc',
          id: 'api-documentation/modifiers',
          label: '修飾器',
        },
      ],
    },

    // Presets 分類
    {
      type: 'category',
      label: '預設套件',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'Sortable',
          collapsible: true,
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'presets/sortable',
              label: 'Sortable 概觀',
            },
            {
              type: 'doc',
              id: 'presets/sortable/sortable-context',
              label: 'SortableContext',
            },
            {
              type: 'doc',
              id: 'presets/sortable/usesortable',
              label: 'useSortable API',
            },
            {
              type: 'doc',
              id: 'presets/sortable/sortable-transitions',
              label: '過渡效果',
            },
            {
              type: 'doc',
              id: 'presets/sortable/sortable-horizontal',
              label: '水平排序',
            },
            {
              type: 'doc',
              id: 'presets/sortable/sortable-virtual',
              label: '虛擬化清單',
            },
          ],
        },
      ],
    },

    // Guides 分類
    {
      type: 'category',
      label: '指南',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'guides/accessibility',
          label: '無障礙',
        },
        {
          type: 'doc',
          id: 'guides/performance',
          label: '效能',
        },
        {
          type: 'doc',
          id: 'guides/testing',
          label: '測試',
        },
      ],
    },
  ],

  // 可以添加更多側邊欄
  // apiSidebar: [...],
};

export default sidebars;
