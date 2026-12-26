import React from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';

export default function Anchor({id}) {
  useBrokenLinks().collectAnchor(id);
  return <span id={id} style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}} />;
}
