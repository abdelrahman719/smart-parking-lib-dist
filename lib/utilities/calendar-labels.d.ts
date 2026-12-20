declare const WEEKDAYS: {
    readonly en: readonly ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    readonly ar: readonly ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
};
type CalendarLanguage = keyof typeof WEEKDAYS;
export declare function getCalendarWeekdays(language: CalendarLanguage): readonly string[];
export declare function getCalendarMonthName(date: Date, language: CalendarLanguage): string;
export {};
