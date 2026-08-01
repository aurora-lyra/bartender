import React from 'react';
import { AnimatePresence } from 'framer-motion';

interface AnimatePresenceWrapperProps {
  children: React.ReactNode;
  mode?: 'sync' | 'wait' | 'popLayout';
  [key: string]: unknown;
}

/**
 * framer-motion 的 AnimatePresence 统一包装。
 * 该版本 AnimatePresence 的返回类型在 React 18 strict 下无法直接作为 JSX 组件，
 * 集中在此处做一次兼容处理，页面无需再写 `as any`。
 */
const AnimatePresenceWrapper: React.FC<AnimatePresenceWrapperProps> = ({ children, ...props }) => {
  const AP = AnimatePresence as React.ElementType;
  return <AP {...props}>{children}</AP>;
};

export default AnimatePresenceWrapper;
