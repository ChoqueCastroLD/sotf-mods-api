/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_LastInputs */

const en_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Last seen`)
};

const es_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visto por última vez`)
};

const de_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zuletzt gesehen`)
};

const fr_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dernière occurrence`)
};

const it_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ultima volta`)
};

const nl_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laatst gezien`)
};

const pl_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ostatnio widziany`)
};

const pt_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visto por último`)
};

const ru_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последний раз`)
};

const sv_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senast sedd`)
};

const tr_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Son görülme`)
};

const zh_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最近出现`)
};

const ja_admin_launcher_last = /** @type {(inputs: Admin_Launcher_LastInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最終確認`)
};

/**
* | output |
* | --- |
* | "Last seen" |
*
* @param {Admin_Launcher_LastInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_last = /** @type {((inputs?: Admin_Launcher_LastInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_LastInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_last(inputs)
	if (locale === "de") return de_admin_launcher_last(inputs)
	if (locale === "fr") return fr_admin_launcher_last(inputs)
	if (locale === "it") return it_admin_launcher_last(inputs)
	if (locale === "nl") return nl_admin_launcher_last(inputs)
	if (locale === "pl") return pl_admin_launcher_last(inputs)
	if (locale === "pt") return pt_admin_launcher_last(inputs)
	if (locale === "ru") return ru_admin_launcher_last(inputs)
	if (locale === "sv") return sv_admin_launcher_last(inputs)
	if (locale === "tr") return tr_admin_launcher_last(inputs)
	if (locale === "zh") return zh_admin_launcher_last(inputs)
	if (locale === "ja") return ja_admin_launcher_last(inputs)
	return en_admin_launcher_last(inputs)
});
