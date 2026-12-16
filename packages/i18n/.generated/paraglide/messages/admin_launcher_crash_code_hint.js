/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Crash_Code_HintInputs */

const en_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Codes look like SML-XXXX-XXXX`)
};

const es_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Los códigos tienen este aspecto: SML-XXXX-XXXX`)
};

const de_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Codes sehen so aus: SML-XXXX-XXXX`)
};

const fr_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les codes ressemblent à SML-XXXX-XXXX`)
};

const it_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I codici hanno questo formato: SML-XXXX-XXXX`)
};

const nl_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Codes zien er zo uit: SML-XXXX-XXXX`)
};

const pl_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kody wyglądają tak: SML-XXXX-XXXX`)
};

const pt_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Os códigos têm este formato: SML-XXXX-XXXX`)
};

const ru_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Коды выглядят так: SML-XXXX-XXXX`)
};

const sv_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Koderna ser ut så här: SML-XXXX-XXXX`)
};

const tr_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kodlar şuna benzer: SML-XXXX-XXXX`)
};

const zh_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`代码格式如 SML-XXXX-XXXX`)
};

const ja_admin_launcher_crash_code_hint = /** @type {(inputs: Admin_Launcher_Crash_Code_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`コードの形式は SML-XXXX-XXXX です`)
};

/**
* | output |
* | --- |
* | "Codes look like SML-XXXX-XXXX" |
*
* @param {Admin_Launcher_Crash_Code_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_crash_code_hint = /** @type {((inputs?: Admin_Launcher_Crash_Code_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_Code_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_crash_code_hint(inputs)
	if (locale === "de") return de_admin_launcher_crash_code_hint(inputs)
	if (locale === "fr") return fr_admin_launcher_crash_code_hint(inputs)
	if (locale === "it") return it_admin_launcher_crash_code_hint(inputs)
	if (locale === "nl") return nl_admin_launcher_crash_code_hint(inputs)
	if (locale === "pl") return pl_admin_launcher_crash_code_hint(inputs)
	if (locale === "pt") return pt_admin_launcher_crash_code_hint(inputs)
	if (locale === "ru") return ru_admin_launcher_crash_code_hint(inputs)
	if (locale === "sv") return sv_admin_launcher_crash_code_hint(inputs)
	if (locale === "tr") return tr_admin_launcher_crash_code_hint(inputs)
	if (locale === "zh") return zh_admin_launcher_crash_code_hint(inputs)
	if (locale === "ja") return ja_admin_launcher_crash_code_hint(inputs)
	return en_admin_launcher_crash_code_hint(inputs)
});
