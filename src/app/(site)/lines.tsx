import { Fragment } from 'react';

/** Renders editor line breaks as <br/>. */
export const lines = (text: string) => text.split('\n').map((line, i, all) => <Fragment key={i}>{line}{i < all.length - 1 && <br />}</Fragment>);
