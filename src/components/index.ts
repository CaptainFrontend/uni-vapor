/**
 * 公共组件体系与统一反馈导出入口
 *
 * 目录分层：
 * - 基础组件（base/ + AppText）：AppText、AppIcon、AppDivider、AppBadge
 * - 反馈组件（feedback/ + AppToast）：AppToast、showToast、hideToast、useToast、AppEmptyState、AppLoading、AppErrorState
 * - 展示组件（display/）：AppCard、AppSection
 * - 导航与容器（NavBar/、NestedScroll/、TabbarMaskModal/）
 */
export {
  hideToast,
  showToast,
  toastError,
  toastInfo,
  toastLoading,
  toastPromise,
  toastState,
  toastSuccess,
  toastWarning,
  useToast
} from './AppToast/index.ts';
export type {
  ToastOptions,
  ToastPosition,
  ToastPromiseMessages,
  ToastState,
  ToastType,
  UseToastReturn
} from './AppToast/index.ts';
