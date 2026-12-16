/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Active_1dInputs */

const en_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Active today`)
};

const es_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Activos hoy`)
};

const de_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Heute aktiv`)
};

const fr_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Actifs aujourd’hui`)
};

const it_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Attivi oggi`)
};

const nl_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Actief vandaag`)
};

const pl_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktywni dzisiaj`)
};

const pt_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ativos hoje`)
};

const ru_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активны сегодня`)
};

const sv_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiva idag`)
};

const tr_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bugün aktif`)
};

const zh_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今日活跃`)
};

const ja_admin_launcher_active_1d = /** @type {(inputs: Admin_Launcher_Active_1dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今日のアクティブ`)
};

/**
* | output |
* | --- |
* | "Active today" |
*
* @param {Admin_Launcher_Active_1dInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_active_1d = /** @type {((inputs?: Admin_Launcher_Active_1dInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Active_1dInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_active_1d(inputs)
	if (locale === "de") return de_admin_launcher_active_1d(inputs)
	if (locale === "fr") return fr_admin_launcher_active_1d(inputs)
	if (locale === "it") return it_admin_launcher_active_1d(inputs)
	if (locale === "nl") return nl_admin_launcher_active_1d(inputs)
	if (locale === "pl") return pl_admin_launcher_active_1d(inputs)
	if (locale === "pt") return pt_admin_launcher_active_1d(inputs)
	if (locale === "ru") return ru_admin_launcher_active_1d(inputs)
	if (locale === "sv") return sv_admin_launcher_active_1d(inputs)
	if (locale === "tr") return tr_admin_launcher_active_1d(inputs)
	if (locale === "zh") return zh_admin_launcher_active_1d(inputs)
	if (locale === "ja") return ja_admin_launcher_active_1d(inputs)
	return en_admin_launcher_active_1d(inputs)
});
