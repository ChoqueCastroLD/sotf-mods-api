/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Log_GameInputs */

const en_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Game log`)
};

const es_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Registro del juego`)
};

const de_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spiellog`)
};

const fr_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Journal du jeu`)
};

const it_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log del gioco`)
};

const nl_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spellog`)
};

const pl_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log gry`)
};

const pt_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log do jogo`)
};

const ru_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лог игры`)
};

const sv_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spellogg`)
};

const tr_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oyun günlüğü`)
};

const zh_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`游戏日志`)
};

const ja_admin_launcher_log_game = /** @type {(inputs: Admin_Launcher_Log_GameInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ゲームログ`)
};

/**
* | output |
* | --- |
* | "Game log" |
*
* @param {Admin_Launcher_Log_GameInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_log_game = /** @type {((inputs?: Admin_Launcher_Log_GameInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Log_GameInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_log_game(inputs)
	if (locale === "de") return de_admin_launcher_log_game(inputs)
	if (locale === "fr") return fr_admin_launcher_log_game(inputs)
	if (locale === "it") return it_admin_launcher_log_game(inputs)
	if (locale === "nl") return nl_admin_launcher_log_game(inputs)
	if (locale === "pl") return pl_admin_launcher_log_game(inputs)
	if (locale === "pt") return pt_admin_launcher_log_game(inputs)
	if (locale === "ru") return ru_admin_launcher_log_game(inputs)
	if (locale === "sv") return sv_admin_launcher_log_game(inputs)
	if (locale === "tr") return tr_admin_launcher_log_game(inputs)
	if (locale === "zh") return zh_admin_launcher_log_game(inputs)
	if (locale === "ja") return ja_admin_launcher_log_game(inputs)
	return en_admin_launcher_log_game(inputs)
});
