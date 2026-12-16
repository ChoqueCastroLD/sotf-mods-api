/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Errors_TitleInputs */

const en_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errors by place and reason`)
};

const es_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errores por lugar y motivo`)
};

const de_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fehler nach Ort und Grund`)
};

const fr_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erreurs par lieu et par cause`)
};

const it_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Errori per posizione e motivo`)
};

const nl_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fouten per plaats en reden`)
};

const pl_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Błędy według miejsca i przyczyny`)
};

const pt_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Erros por local e motivo`)
};

const ru_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ошибки по месту и причине`)
};

const sv_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel per plats och orsak`)
};

const tr_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yer ve nedene göre hatalar`)
};

const zh_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`按位置和原因统计的错误`)
};

const ja_admin_launcher_errors_title = /** @type {(inputs: Admin_Launcher_Errors_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`場所と原因別のエラー`)
};

/**
* | output |
* | --- |
* | "Errors by place and reason" |
*
* @param {Admin_Launcher_Errors_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_errors_title = /** @type {((inputs?: Admin_Launcher_Errors_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Errors_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_errors_title(inputs)
	if (locale === "de") return de_admin_launcher_errors_title(inputs)
	if (locale === "fr") return fr_admin_launcher_errors_title(inputs)
	if (locale === "it") return it_admin_launcher_errors_title(inputs)
	if (locale === "nl") return nl_admin_launcher_errors_title(inputs)
	if (locale === "pl") return pl_admin_launcher_errors_title(inputs)
	if (locale === "pt") return pt_admin_launcher_errors_title(inputs)
	if (locale === "ru") return ru_admin_launcher_errors_title(inputs)
	if (locale === "sv") return sv_admin_launcher_errors_title(inputs)
	if (locale === "tr") return tr_admin_launcher_errors_title(inputs)
	if (locale === "zh") return zh_admin_launcher_errors_title(inputs)
	if (locale === "ja") return ja_admin_launcher_errors_title(inputs)
	return en_admin_launcher_errors_title(inputs)
});
