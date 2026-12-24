/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Settings_Notif_Player_Errors_HintInputs */

const en_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`One of your mods fails for several players. Once a week at most.`)
};

const es_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uno de tus mods falla a varios jugadores. Como máximo una vez por semana.`)
};

const de_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Einer deiner Mods macht bei mehreren Spielern Probleme. Höchstens einmal pro Woche.`)
};

const fr_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un de vos mods échoue chez plusieurs joueurs. Une fois par semaine au plus.`)
};

const it_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Una delle tue mod dà errori a diversi giocatori. Al massimo una volta a settimana.`)
};

const nl_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een van je mods geeft fouten bij meerdere spelers. Hooguit één keer per week.`)
};

const pl_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jeden z twoich modów nie działa u kilku graczy. Najwyżej raz w tygodniu.`)
};

const pt_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um dos seus mods falha para vários jogadores. No máximo uma vez por semana.`)
};

const ru_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Один из ваших модов даёт ошибки у нескольких игроков. Не чаще раза в неделю.`)
};

const sv_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En av dina moddar ger fel för flera spelare. Högst en gång i veckan.`)
};

const tr_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modlarından biri birkaç oyuncuda hata veriyor. Haftada en fazla bir kez.`)
};

const zh_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`你的某个模组在多名玩家处出错。每周最多一次。`)
};

const ja_settings_notif_player_errors_hint = /** @type {(inputs: Settings_Notif_Player_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`あなたの MOD が複数のプレイヤーで失敗したとき。週に 1 回まで。`)
};

/**
* | output |
* | --- |
* | "One of your mods fails for several players. Once a week at most." |
*
* @param {Settings_Notif_Player_Errors_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const settings_notif_player_errors_hint = /** @type {((inputs?: Settings_Notif_Player_Errors_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Notif_Player_Errors_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_settings_notif_player_errors_hint(inputs)
	if (locale === "de") return de_settings_notif_player_errors_hint(inputs)
	if (locale === "fr") return fr_settings_notif_player_errors_hint(inputs)
	if (locale === "it") return it_settings_notif_player_errors_hint(inputs)
	if (locale === "nl") return nl_settings_notif_player_errors_hint(inputs)
	if (locale === "pl") return pl_settings_notif_player_errors_hint(inputs)
	if (locale === "pt") return pt_settings_notif_player_errors_hint(inputs)
	if (locale === "ru") return ru_settings_notif_player_errors_hint(inputs)
	if (locale === "sv") return sv_settings_notif_player_errors_hint(inputs)
	if (locale === "tr") return tr_settings_notif_player_errors_hint(inputs)
	if (locale === "zh") return zh_settings_notif_player_errors_hint(inputs)
	if (locale === "ja") return ja_settings_notif_player_errors_hint(inputs)
	return en_settings_notif_player_errors_hint(inputs)
});
