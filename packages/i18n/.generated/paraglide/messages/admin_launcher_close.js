/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_CloseInputs */

const en_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Close`)
};

const es_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cerrar`)
};

const de_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schließen`)
};

const fr_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fermer`)
};

const it_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Chiudi`)
};

const nl_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sluiten`)
};

const pl_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zamknij`)
};

const pt_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fechar`)
};

const ru_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Закрыть`)
};

const sv_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stäng`)
};

const tr_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kapat`)
};

const zh_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`关闭`)
};

const ja_admin_launcher_close = /** @type {(inputs: Admin_Launcher_CloseInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`閉じる`)
};

/**
* | output |
* | --- |
* | "Close" |
*
* @param {Admin_Launcher_CloseInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_close = /** @type {((inputs?: Admin_Launcher_CloseInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_CloseInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_close(inputs)
	if (locale === "de") return de_admin_launcher_close(inputs)
	if (locale === "fr") return fr_admin_launcher_close(inputs)
	if (locale === "it") return it_admin_launcher_close(inputs)
	if (locale === "nl") return nl_admin_launcher_close(inputs)
	if (locale === "pl") return pl_admin_launcher_close(inputs)
	if (locale === "pt") return pt_admin_launcher_close(inputs)
	if (locale === "ru") return ru_admin_launcher_close(inputs)
	if (locale === "sv") return sv_admin_launcher_close(inputs)
	if (locale === "tr") return tr_admin_launcher_close(inputs)
	if (locale === "zh") return zh_admin_launcher_close(inputs)
	if (locale === "ja") return ja_admin_launcher_close(inputs)
	return en_admin_launcher_close(inputs)
});
