export type LocalizedString = import('../runtime.js').LocalizedString;
export type Launcher_Install_NoteInputs = {};
/**
* | output |
* | --- |
* | "The first start takes a few minutes while RedLoader prepares the game once. After that the menu appears in about a second." |
*
* @param {Launcher_Install_NoteInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const launcher_install_note: ((inputs?: Launcher_Install_NoteInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_NoteInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
