/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_SessionsInputs */

const en_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessions`)
};

const es_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sesiones`)
};

const de_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sitzungen`)
};

const fr_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessions`)
};

const it_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessioni`)
};

const nl_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessies`)
};

const pl_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sesje`)
};

const pt_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessões`)
};

const ru_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сессии`)
};

const sv_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessioner`)
};

const tr_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oturumlar`)
};

const zh_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`会话`)
};

const ja_admin_launcher_sessions = /** @type {(inputs: Admin_Launcher_SessionsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`セッション`)
};

/**
* | output |
* | --- |
* | "Sessions" |
*
* @param {Admin_Launcher_SessionsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_sessions = /** @type {((inputs?: Admin_Launcher_SessionsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_SessionsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_sessions(inputs)
	if (locale === "de") return de_admin_launcher_sessions(inputs)
	if (locale === "fr") return fr_admin_launcher_sessions(inputs)
	if (locale === "it") return it_admin_launcher_sessions(inputs)
	if (locale === "nl") return nl_admin_launcher_sessions(inputs)
	if (locale === "pl") return pl_admin_launcher_sessions(inputs)
	if (locale === "pt") return pt_admin_launcher_sessions(inputs)
	if (locale === "ru") return ru_admin_launcher_sessions(inputs)
	if (locale === "sv") return sv_admin_launcher_sessions(inputs)
	if (locale === "tr") return tr_admin_launcher_sessions(inputs)
	if (locale === "zh") return zh_admin_launcher_sessions(inputs)
	if (locale === "ja") return ja_admin_launcher_sessions(inputs)
	return en_admin_launcher_sessions(inputs)
});
