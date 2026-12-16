/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Copy_LogInputs */

const en_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copy log`)
};

const es_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copiar registro`)
};

const de_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log kopieren`)
};

const fr_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copier le journal`)
};

const it_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copia il log`)
};

const nl_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log kopiëren`)
};

const pl_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiuj log`)
};

const pt_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copiar log`)
};

const ru_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Копировать лог`)
};

const sv_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera logg`)
};

const tr_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Günlüğü kopyala`)
};

const zh_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`复制日志`)
};

const ja_admin_launcher_copy_log = /** @type {(inputs: Admin_Launcher_Copy_LogInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ログをコピー`)
};

/**
* | output |
* | --- |
* | "Copy log" |
*
* @param {Admin_Launcher_Copy_LogInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_copy_log = /** @type {((inputs?: Admin_Launcher_Copy_LogInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Copy_LogInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_copy_log(inputs)
	if (locale === "de") return de_admin_launcher_copy_log(inputs)
	if (locale === "fr") return fr_admin_launcher_copy_log(inputs)
	if (locale === "it") return it_admin_launcher_copy_log(inputs)
	if (locale === "nl") return nl_admin_launcher_copy_log(inputs)
	if (locale === "pl") return pl_admin_launcher_copy_log(inputs)
	if (locale === "pt") return pt_admin_launcher_copy_log(inputs)
	if (locale === "ru") return ru_admin_launcher_copy_log(inputs)
	if (locale === "sv") return sv_admin_launcher_copy_log(inputs)
	if (locale === "tr") return tr_admin_launcher_copy_log(inputs)
	if (locale === "zh") return zh_admin_launcher_copy_log(inputs)
	if (locale === "ja") return ja_admin_launcher_copy_log(inputs)
	return en_admin_launcher_copy_log(inputs)
});
