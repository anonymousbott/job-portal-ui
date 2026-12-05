import { cloneElement, useId } from "react";

// Shows `content` above `children` on hover or keyboard focus.
// `children` must be a single focusable element; it receives aria-describedby.
export const Tooltip = ({ content, children }) => {
  const tooltipId = useId();

  return (
    <span className="group/tooltip relative inline-flex">
      {cloneElement(children, { "aria-describedby": tooltipId })}
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-64 -translate-x-1/2 translate-y-1 opacity-0 invisible transition-all duration-300 group-hover/tooltip:visible group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100 group-focus-within/tooltip:visible group-focus-within/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100"
      >
        <span className="relative block overflow-hidden rounded-xl border border-gray-700/50 bg-gray-900/95 p-3 text-left text-xs leading-relaxed text-gray-200 shadow-xl backdrop-blur-sm">
          <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary-500 to-purple-500"></span>
          {content}
        </span>
        <span className="absolute left-1/2 top-full -mt-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-gray-700/50 bg-gray-900"></span>
      </span>
    </span>
  );
};
