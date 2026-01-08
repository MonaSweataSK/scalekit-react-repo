import React, { useState } from 'react';

export default function NavItem({ val, level = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = val.children?.length;

  const icon = hasChildren ? (isExpanded ? '▾' : '▸') : '•';

  return (
    <div>
      <span
        style={{ paddingLeft: `${level * 8}px` }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {icon} {val.title}
      </span>

      {isExpanded &&
        hasChildren &&
        val.children.map((child) => (
          <NavItem key={child.id} val={child} level={level + 1} />
        ))}
    </div>
  );
}
