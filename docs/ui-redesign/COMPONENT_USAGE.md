# 公共组件使用说明与示例 (`COMPONENT_USAGE.md`)

---

## 1. 组件展示页面
已创建独立展示页 `src/sub/examples/components.uvue`（路由名 `componentsShowcase`，路径 `/src/sub/examples/components`），可在页面内实时切换 Light / Dark 主题并交互测试全部公共组件。

## 2. 常用组件调用示例

### `AppText`
```html
<AppText variant="title">主标题</AppText>
<AppText variant="body" tone="secondary" :lines="2">支持全局缩放与两行省略</AppText>
```

### `AppCard` & `AppSection`
```html
<AppSection title="最近测评" description="仅展示近 30 天记录" action-text="更多" @action="onMore">
  <AppCard title="卡片标题" variant="bordered" clickable @click="onOpen">
    <AppText variant="body">卡片主体内容</AppText>
    <template #footer>
      <AppText variant="caption" tone="primary">查看详情</AppText>
    </template>
  </AppCard>
</AppSection>
```

### `AppEmptyState` / `AppLoading` / `AppErrorState`
```html
<AppLoading v-if="loading" mode="page" text="加载中..." />
<AppErrorState v-else-if="hasError" preset="network" @retry="reload" />
<AppEmptyState v-else-if="list.length === 0" preset="data" action-text="去刷新" @action="reload" />
```
