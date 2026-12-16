/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Active_7dInputs */

const en_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Active this week`)
};

const es_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Activos esta semana`)
};

const de_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Diese Woche aktiv`)
};

const fr_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Actifs cette semaine`)
};

const it_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Attivi questa settimana`)
};

const nl_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Actief deze week`)
};

const pl_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktywni w tym tygodniu`)
};

const pt_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ativos esta semana`)
};

const ru_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Активны на этой неделе`)
};

const sv_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiva den här veckan`)
};

const tr_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu hafta aktif`)
};

const zh_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`本周活跃`)
};

const ja_admin_launcher_active_7d = /** @type {(inputs: Admin_Launcher_Active_7dInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今週のアクティブ`)
};

/**
* | output |
* | --- |
* | "Active this week" |
*
* @param {Admin_Launcher_Active_7dInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_active_7d = /** @type {((inputs?: Admin_Launcher_Active_7dInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Active_7dInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_active_7d(inputs)
	if (locale === "de") return de_admin_launcher_active_7d(inputs)
	if (locale === "fr") return fr_admin_launcher_active_7d(inputs)
	if (locale === "it") return it_admin_launcher_active_7d(inputs)
	if (locale === "nl") return nl_admin_launcher_active_7d(inputs)
	if (locale === "pl") return pl_admin_launcher_active_7d(inputs)
	if (locale === "pt") return pt_admin_launcher_active_7d(inputs)
	if (locale === "ru") return ru_admin_launcher_active_7d(inputs)
	if (locale === "sv") return sv_admin_launcher_active_7d(inputs)
	if (locale === "tr") return tr_admin_launcher_active_7d(inputs)
	if (locale === "zh") return zh_admin_launcher_active_7d(inputs)
	if (locale === "ja") return ja_admin_launcher_active_7d(inputs)
	return en_admin_launcher_active_7d(inputs)
});
