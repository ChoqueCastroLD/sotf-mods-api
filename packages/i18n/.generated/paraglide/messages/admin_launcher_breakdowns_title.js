/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Breakdowns_TitleInputs */

const en_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Breakdowns`)
};

const es_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Desgloses`)
};

const de_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aufschlüsselung`)
};

const fr_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Répartitions`)
};

const it_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Suddivisioni`)
};

const nl_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uitsplitsingen`)
};

const pl_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zestawienia`)
};

const pt_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Detalhamento`)
};

const ru_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Разбивка`)
};

const sv_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppdelningar`)
};

const tr_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dökümler`)
};

const zh_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`细分`)
};

const ja_admin_launcher_breakdowns_title = /** @type {(inputs: Admin_Launcher_Breakdowns_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`内訳`)
};

/**
* | output |
* | --- |
* | "Breakdowns" |
*
* @param {Admin_Launcher_Breakdowns_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_breakdowns_title = /** @type {((inputs?: Admin_Launcher_Breakdowns_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Breakdowns_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_breakdowns_title(inputs)
	if (locale === "de") return de_admin_launcher_breakdowns_title(inputs)
	if (locale === "fr") return fr_admin_launcher_breakdowns_title(inputs)
	if (locale === "it") return it_admin_launcher_breakdowns_title(inputs)
	if (locale === "nl") return nl_admin_launcher_breakdowns_title(inputs)
	if (locale === "pl") return pl_admin_launcher_breakdowns_title(inputs)
	if (locale === "pt") return pt_admin_launcher_breakdowns_title(inputs)
	if (locale === "ru") return ru_admin_launcher_breakdowns_title(inputs)
	if (locale === "sv") return sv_admin_launcher_breakdowns_title(inputs)
	if (locale === "tr") return tr_admin_launcher_breakdowns_title(inputs)
	if (locale === "zh") return zh_admin_launcher_breakdowns_title(inputs)
	if (locale === "ja") return ja_admin_launcher_breakdowns_title(inputs)
	return en_admin_launcher_breakdowns_title(inputs)
});
