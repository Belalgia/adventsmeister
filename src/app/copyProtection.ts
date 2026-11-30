/**
 * Nothing in the app can be selected, copied or long-pressed, except elements marked `.selectable`
 * (the collected fragments) and text inputs. CSS (`user-select: none`) does most of the work;
 * these listeners close the remaining paths (context menu, copy shortcut, drag).
 */

function isAllowedTarget(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('.selectable, input, textarea') !== null;
}

function selectionIsAllowed(): boolean {
  const selection = document.getSelection();
  const anchor = selection?.anchorNode;
  const element = anchor instanceof Element ? anchor : anchor?.parentElement ?? null;
  return element?.closest('.selectable, input, textarea') != null;
}

export function installCopyProtection(target: Document = document): () => void {
  const onContextMenu = (event: Event) => {
    if (!isAllowedTarget(event.target)) {
      event.preventDefault();
    }
  };
  const onCopy = (event: ClipboardEvent) => {
    if (!selectionIsAllowed() && !isAllowedTarget(event.target)) {
      event.preventDefault();
    }
  };
  const onDragStart = (event: Event) => {
    if (!isAllowedTarget(event.target)) {
      event.preventDefault();
    }
  };
  target.addEventListener('contextmenu', onContextMenu);
  target.addEventListener('copy', onCopy);
  target.addEventListener('dragstart', onDragStart);
  return () => {
    target.removeEventListener('contextmenu', onContextMenu);
    target.removeEventListener('copy', onCopy);
    target.removeEventListener('dragstart', onDragStart);
  };
}
