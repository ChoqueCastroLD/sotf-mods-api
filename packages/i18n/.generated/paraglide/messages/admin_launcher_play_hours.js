/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Play_HoursInputs */

const en_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hours played`)
};

const es_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Horas jugadas`)
};

const de_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gespielte Stunden`)
};

const fr_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Heures jouées`)
};

const it_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ore giocate`)
};

const nl_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uren gespeeld`)
};

const pl_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Godziny gry`)
};

const pt_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Horas jogadas`)
};

const ru_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Часов в игре`)
};

const sv_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Speltimmar`)
};

const tr_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oynanan saat`)
};

const zh_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`游戏时长（小时）`)
};

const ja_admin_launcher_play_hours = /** @type {(inputs: Admin_Launcher_Play_HoursInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイ時間（時間）`)
};

/**
* | output |
* | --- |
* | "Hours played" |
*
* @param {Admin_Launcher_Play_HoursInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_play_hours = /** @type {((inputs?: Admin_Launcher_Play_HoursInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Play_HoursInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_play_hours(inputs)
	if (locale === "de") return de_admin_launcher_play_hours(inputs)
	if (locale === "fr") return fr_admin_launcher_play_hours(inputs)
	if (locale === "it") return it_admin_launcher_play_hours(inputs)
	if (locale === "nl") return nl_admin_launcher_play_hours(inputs)
	if (locale === "pl") return pl_admin_launcher_play_hours(inputs)
	if (locale === "pt") return pt_admin_launcher_play_hours(inputs)
	if (locale === "ru") return ru_admin_launcher_play_hours(inputs)
	if (locale === "sv") return sv_admin_launcher_play_hours(inputs)
	if (locale === "tr") return tr_admin_launcher_play_hours(inputs)
	if (locale === "zh") return zh_admin_launcher_play_hours(inputs)
	if (locale === "ja") return ja_admin_launcher_play_hours(inputs)
	return en_admin_launcher_play_hours(inputs)
});
