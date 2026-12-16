/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_ErrorInputs */

const en_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Error`)
};

const es_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Error`)
};

const de_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fehler`)
};

const fr_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erreur`)
};

const it_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errore`)
};

const nl_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fout`)
};

const pl_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Błąd`)
};

const pt_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erro`)
};

const ru_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибка`)
};

const sv_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel`)
};

const tr_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hata`)
};

const zh_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`错误`)
};

const ja_admin_launcher_error = /** @type {(inputs: Admin_Launcher_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`エラー`)
};

/**
* | output |
* | --- |
* | "Error" |
*
* @param {Admin_Launcher_ErrorInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_error = /** @type {((inputs?: Admin_Launcher_ErrorInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_ErrorInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_error(inputs)
	if (locale === "de") return de_admin_launcher_error(inputs)
	if (locale === "fr") return fr_admin_launcher_error(inputs)
	if (locale === "it") return it_admin_launcher_error(inputs)
	if (locale === "nl") return nl_admin_launcher_error(inputs)
	if (locale === "pl") return pl_admin_launcher_error(inputs)
	if (locale === "pt") return pt_admin_launcher_error(inputs)
	if (locale === "ru") return ru_admin_launcher_error(inputs)
	if (locale === "sv") return sv_admin_launcher_error(inputs)
	if (locale === "tr") return tr_admin_launcher_error(inputs)
	if (locale === "zh") return zh_admin_launcher_error(inputs)
	if (locale === "ja") return ja_admin_launcher_error(inputs)
	return en_admin_launcher_error(inputs)
});
