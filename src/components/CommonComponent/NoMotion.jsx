import React from "react";

const createMotionComponent = (Tag) => {
  const MotionComponent = ({
    children,
    style,
    initial,
    animate,
    exit,
    transition,
    whileHover,
    whileTap,
    layout,
    variants,
    custom,
    ...props
  }) => <Tag {...props}>{children}</Tag>;

  MotionComponent.displayName = `Motion${Tag}`;
  return MotionComponent;
};

const motion = new Proxy(
  {},
  {
    get(_, prop) {
      if (prop === "create") return createMotionComponent;
      return createMotionComponent(prop);
    },
  }
);

const AnimatePresence = ({ children }) => <>{children}</>;
const LayoutGroup = ({ children }) => <>{children}</>;

const useMotionValue = (initialValue) => {
  const valueRef = React.useRef(initialValue);

  return {
    get: () => valueRef.current,
    set: (nextValue) => {
      valueRef.current = nextValue;
    },
  };
};

const useAnimationFrame = () => undefined;

export { motion, AnimatePresence, LayoutGroup, useMotionValue, useAnimationFrame };
export default motion;
