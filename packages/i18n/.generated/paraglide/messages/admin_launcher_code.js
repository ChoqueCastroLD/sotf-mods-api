/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_CodeInputs */

const en_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Code`)
};

const es_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Código`)
};

const de_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Code`)
};

const fr_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Code`)
};

const it_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Codice`)
};

const nl_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Code`)
};

const pl_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kod`)
};

const pt_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Código`)
};

const ru_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Код`)
};

const sv_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kod`)
};

const tr_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kod`)
};

const zh_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`代码`)
};

const ja_admin_launcher_code = /** @type {(inputs: Admin_Launcher_CodeInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`コード`)
};

/**
* | output |
* | --- |
* | "Code" |
*
* @param {Admin_Launcher_CodeInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_code = /** @type {((inputs?: Admin_Launcher_CodeInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_CodeInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_code(inputs)
	if (locale === "de") return de_admin_launcher_code(inputs)
	if (locale === "fr") return fr_admin_launcher_code(inputs)
	if (locale === "it") return it_admin_launcher_code(inputs)
	if (locale === "nl") return nl_admin_launcher_code(inputs)
	if (locale === "pl") return pl_admin_launcher_code(inputs)
	if (locale === "pt") return pt_admin_launcher_code(inputs)
	if (locale === "ru") return ru_admin_launcher_code(inputs)
	if (locale === "sv") return sv_admin_launcher_code(inputs)
	if (locale === "tr") return tr_admin_launcher_code(inputs)
	if (locale === "zh") return zh_admin_launcher_code(inputs)
	if (locale === "ja") return ja_admin_launcher_code(inputs)
	return en_admin_launcher_code(inputs)
});
