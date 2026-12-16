/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_First_ErrorInputs */

const en_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`First error`)
};

const es_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Primer error`)
};

const de_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erster Fehler`)
};

const fr_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Première erreur`)
};

const it_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Primo errore`)
};

const nl_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eerste fout`)
};

const pl_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pierwszy błąd`)
};

const pt_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Primeiro erro`)
};

const ru_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Первая ошибка`)
};

const sv_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Första felet`)
};

const tr_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İlk hata`)
};

const zh_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`首个错误`)
};

const ja_admin_launcher_first_error = /** @type {(inputs: Admin_Launcher_First_ErrorInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最初のエラー`)
};

/**
* | output |
* | --- |
* | "First error" |
*
* @param {Admin_Launcher_First_ErrorInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_first_error = /** @type {((inputs?: Admin_Launcher_First_ErrorInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_First_ErrorInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_first_error(inputs)
	if (locale === "de") return de_admin_launcher_first_error(inputs)
	if (locale === "fr") return fr_admin_launcher_first_error(inputs)
	if (locale === "it") return it_admin_launcher_first_error(inputs)
	if (locale === "nl") return nl_admin_launcher_first_error(inputs)
	if (locale === "pl") return pl_admin_launcher_first_error(inputs)
	if (locale === "pt") return pt_admin_launcher_first_error(inputs)
	if (locale === "ru") return ru_admin_launcher_first_error(inputs)
	if (locale === "sv") return sv_admin_launcher_first_error(inputs)
	if (locale === "tr") return tr_admin_launcher_first_error(inputs)
	if (locale === "zh") return zh_admin_launcher_first_error(inputs)
	if (locale === "ja") return ja_admin_launcher_first_error(inputs)
	return en_admin_launcher_first_error(inputs)
});
