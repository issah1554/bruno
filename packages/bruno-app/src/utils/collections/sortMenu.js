import React from 'react';
import {
  IconArrowsSort,
  IconSortAscendingLetters,
  IconSortDescendingLetters,
  IconClock,
  IconCheck
} from '@tabler/icons';

export const buildSortSubmenuItems = ({ activeOrder = 'default', onSelect, includeInherit = false }) => {
  const options = [
    ...(includeInherit
      ? [{ id: 'sort-inherit', order: 'inherit', label: 'Inherit from Parent', icon: IconArrowsSort }]
      : []),
    { id: 'sort-default', order: 'default', label: 'Default', icon: IconArrowsSort },
    { id: 'sort-alpha', order: 'alphabetical', label: 'Name (A–Z)', icon: IconSortAscendingLetters },
    { id: 'sort-reverse-alpha', order: 'reverseAlphabetical', label: 'Name (Z–A)', icon: IconSortDescendingLetters },
    { id: 'sort-last-modified-desc', order: 'lastModifiedDesc', label: 'Last Modified (Newest)', icon: IconClock },
    { id: 'sort-last-modified-asc', order: 'lastModifiedAsc', label: 'Last Modified (Oldest)', icon: IconClock }
  ];

  return options.map((opt) => ({
    id: opt.id,
    leftSection: opt.icon,
    label: opt.label,
    rightSection: activeOrder === opt.order ? <IconCheck size={14} strokeWidth={2} /> : null,
    onClick: () => onSelect(opt.order)
  }));
};
