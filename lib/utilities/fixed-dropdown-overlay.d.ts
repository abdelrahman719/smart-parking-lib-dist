/** Shared viewport positioning for opt-in fixed dropdown panels. */
export declare class FixedDropdownOverlay {
    private readonly trigger;
    private readonly panel;
    private readonly mode;
    private readonly isOpen;
    private readonly isUserMode;
    constructor(trigger: () => HTMLElement | undefined, panel: () => HTMLElement | undefined, mode: () => 'inline' | 'fixed', isOpen: () => boolean, isUserMode?: () => boolean);
    private readonly overlayGap;
    private readonly viewportEdgeGap;
    private overlayListenersActive;
    private positionFrame;
    private readonly positionOverlayHandler;
    activateFixedOverlay(): void;
    deactivateFixedOverlay(): void;
    scheduleOverlayPosition(): void;
    private positionFixedOverlay;
    private resetOverlayStyles;
}
