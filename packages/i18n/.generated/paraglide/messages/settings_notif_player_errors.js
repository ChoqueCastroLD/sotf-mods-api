/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Settings_Notif_Player_ErrorsInputs */

const en_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errors in my mods`)
};

const es_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errores en mis mods`)
};

const de_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fehler in meinen Mods`)
};

const fr_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erreurs dans mes mods`)
};

const it_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errori nelle mie mod`)
};

const nl_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fouten in mijn mods`)
};

const pl_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Błędy w moich modach`)
};

const pt_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erros nos meus mods`)
};

const ru_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибки в моих модах`)
};

const sv_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel i mina moddar`)
};

const tr_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modlarımdaki hatalar`)
};

const zh_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`我的模组出错`)
};

const ja_settings_notif_player_errors = /** @type {(inputs: Settings_Notif_Player_ErrorsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`自分の MOD のエラー`)
};

/**
* | output |
* | --- |
* | "Errors in my mods" |
*
* @param {Settings_Notif_Player_ErrorsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const settings_notif_player_errors = /** @type {((inputs?: Settings_Notif_Player_ErrorsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Notif_Player_ErrorsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_settings_notif_player_errors(inputs)
	if (locale === "de") return de_settings_notif_player_errors(inputs)
	if (locale === "fr") return fr_settings_notif_player_errors(inputs)
	if (locale === "it") return it_settings_notif_player_errors(inputs)
	if (locale === "nl") return nl_settings_notif_player_errors(inputs)
	if (locale === "pl") return pl_settings_notif_player_errors(inputs)
	if (locale === "pt") return pt_settings_notif_player_errors(inputs)
	if (locale === "ru") return ru_settings_notif_player_errors(inputs)
	if (locale === "sv") return sv_settings_notif_player_errors(inputs)
	if (locale === "tr") return tr_settings_notif_player_errors(inputs)
	if (locale === "zh") return zh_settings_notif_player_errors(inputs)
	if (locale === "ja") return ja_settings_notif_player_errors(inputs)
	return en_settings_notif_player_errors(inputs)
});
