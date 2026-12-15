import { canBeAutoshifted } from "../../hw/autoshift";

/** An action slot with no key: 0 in the editor, 1 (IDLE) as stored on the keyboard. */
export const isEmptyAction = (action: number | undefined | null): boolean =>
  action === undefined || action === null || action === 0 || action === 1;

/** A Fast Superkey has only TAP and HOLD set; the firmware treats any other combination as a normal Superkey. */
export const isFastSuperkey = (actions: number[]): boolean =>
  !isEmptyAction(actions[0]) && !isEmptyAction(actions[1]) && [2, 3, 4].every(i => isEmptyAction(actions[i]));

/**
 * Hold Tap Action can be used on a Fast Superkey whose TAP is a key that Autoshift supports: a bare key code,
 * without modifiers, in the same range the Autoshift firmware accepts.
 */
export const holdTapAllowed = (actions: number[]): boolean => isFastSuperkey(actions) && canBeAutoshifted(actions[0]);
