import * as i0 from "@angular/core";
type StatusKey = 'pending_user' | 'pending_operator' | 'pending_operator_violation' | 'canceled_violation' | 'completed' | 'mission_completed' | 'scheduled' | 'vehicle_available' | 'vehicle_maintenance' | 'paid' | 'not_paid' | 'active' | 'inactive' | 'canceled' | 'deleted' | 'archived' | 'open' | 'inprogress' | 'closed' | 'running' | 'upcoming' | 'default' | 'past' | 'new' | 'resolved' | 'acknowledged' | 'falsepositive' | 'under_maintenance' | 'submitted' | 'approved' | 'rejected' | 'withdrawn' | 'deleted_by_employee';
interface StyleDef {
    color: string;
    bg?: string;
    border?: string;
    /** Dot colour, when the design wants it darker than the label. Falls back to `color`. */
    dot?: string;
    label: string;
}
export declare class CustomStatusLabelComponent {
    /** Optional domain-specific translation key; omitted consumers retain the standard label. */
    labelKey: string;
    status: string;
    uppercase: boolean;
    extraText: string;
    private normalize;
    get key(): StatusKey;
    get s(): StyleDef;
    static ɵfac: i0.ɵɵFactoryDeclaration<CustomStatusLabelComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CustomStatusLabelComponent, "custom-status-label", never, { "labelKey": { "alias": "labelKey"; "required": false; }; "status": { "alias": "status"; "required": true; }; "uppercase": { "alias": "uppercase"; "required": false; }; "extraText": { "alias": "extraText"; "required": false; }; }, {}, never, never, true, never>;
}
export {};
