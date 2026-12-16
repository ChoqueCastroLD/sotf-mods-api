/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_TimesInputs */

const en_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Times`)
};

const es_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Veces`)
};

const de_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anzahl`)
};

const fr_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fois`)
};

const it_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Volte`)
};

const nl_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Keer`)
};

const pl_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Razy`)
};

const pt_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vezes`)
};

const ru_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Раз`)
};

const sv_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gånger`)
};

const tr_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kez`)
};

const zh_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`次数`)
};

const ja_admin_launcher_times = /** @type {(inputs: Admin_Launcher_TimesInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`回数`)
};

/**
* | output |
* | --- |
* | "Times" |
*
* @param {Admin_Launcher_TimesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_times = /** @type {((inputs?: Admin_Launcher_TimesInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_TimesInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_times(inputs)
	if (locale === "de") return de_admin_launcher_times(inputs)
	if (locale === "fr") return fr_admin_launcher_times(inputs)
	if (locale === "it") return it_admin_launcher_times(inputs)
	if (locale === "nl") return nl_admin_launcher_times(inputs)
	if (locale === "pl") return pl_admin_launcher_times(inputs)
	if (locale === "pt") return pt_admin_launcher_times(inputs)
	if (locale === "ru") return ru_admin_launcher_times(inputs)
	if (locale === "sv") return sv_admin_launcher_times(inputs)
	if (locale === "tr") return tr_admin_launcher_times(inputs)
	if (locale === "zh") return zh_admin_launcher_times(inputs)
	if (locale === "ja") return ja_admin_launcher_times(inputs)
	return en_admin_launcher_times(inputs)
});
