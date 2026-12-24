export type LocalizedString = import('../runtime.js').LocalizedString;
export type Signals_Player_ErrorsInputs = {
    mod: NonNullable<unknown>;
    players: NonNullable<unknown>;
};
/**
* | output |
* | --- |
* | "{mod} fails for {players} players using SotF Mods Launcher. See the errors." |
*
* @param {Signals_Player_ErrorsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export declare const signals_player_errors: ((inputs: Signals_Player_ErrorsInputs, options?: {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}) => LocalizedString) & import('../runtime.js').MessageMetadata<Signals_Player_ErrorsInputs, {
    locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja";
}, {}>;
