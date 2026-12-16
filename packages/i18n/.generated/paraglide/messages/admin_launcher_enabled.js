/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_EnabledInputs */

const en_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Turned on`)
};

const es_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Activado`)
};

const de_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiviert`)
};

const fr_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Activé`)
};

const it_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Attivata`)
};

const nl_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ingeschakeld`)
};

const pl_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Włączony`)
};

const pt_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ativado`)
};

const ru_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Включён`)
};

const sv_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktiverad`)
};

const tr_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Açık`)
};

const zh_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已启用`)
};

const ja_admin_launcher_enabled = /** @type {(inputs: Admin_Launcher_EnabledInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`有効`)
};

/**
* | output |
* | --- |
* | "Turned on" |
*
* @param {Admin_Launcher_EnabledInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_enabled = /** @type {((inputs?: Admin_Launcher_EnabledInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_EnabledInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_enabled(inputs)
	if (locale === "de") return de_admin_launcher_enabled(inputs)
	if (locale === "fr") return fr_admin_launcher_enabled(inputs)
	if (locale === "it") return it_admin_launcher_enabled(inputs)
	if (locale === "nl") return nl_admin_launcher_enabled(inputs)
	if (locale === "pl") return pl_admin_launcher_enabled(inputs)
	if (locale === "pt") return pt_admin_launcher_enabled(inputs)
	if (locale === "ru") return ru_admin_launcher_enabled(inputs)
	if (locale === "sv") return sv_admin_launcher_enabled(inputs)
	if (locale === "tr") return tr_admin_launcher_enabled(inputs)
	if (locale === "zh") return zh_admin_launcher_enabled(inputs)
	if (locale === "ja") return ja_admin_launcher_enabled(inputs)
	return en_admin_launcher_enabled(inputs)
});
