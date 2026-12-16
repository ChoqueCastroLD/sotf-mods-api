/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_WhenInputs */

const en_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sent`)
};

const es_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enviado`)
};

const de_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gesendet`)
};

const fr_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Envoyé`)
};

const it_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inviato`)
};

const nl_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verzonden`)
};

const pl_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wysłano`)
};

const pt_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Enviado`)
};

const ru_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Отправлен`)
};

const sv_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skickad`)
};

const tr_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gönderildi`)
};

const zh_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`发送时间`)
};

const ja_admin_launcher_when = /** @type {(inputs: Admin_Launcher_WhenInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`送信日時`)
};

/**
* | output |
* | --- |
* | "Sent" |
*
* @param {Admin_Launcher_WhenInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_when = /** @type {((inputs?: Admin_Launcher_WhenInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_WhenInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_when(inputs)
	if (locale === "de") return de_admin_launcher_when(inputs)
	if (locale === "fr") return fr_admin_launcher_when(inputs)
	if (locale === "it") return it_admin_launcher_when(inputs)
	if (locale === "nl") return nl_admin_launcher_when(inputs)
	if (locale === "pl") return pl_admin_launcher_when(inputs)
	if (locale === "pt") return pt_admin_launcher_when(inputs)
	if (locale === "ru") return ru_admin_launcher_when(inputs)
	if (locale === "sv") return sv_admin_launcher_when(inputs)
	if (locale === "tr") return tr_admin_launcher_when(inputs)
	if (locale === "zh") return zh_admin_launcher_when(inputs)
	if (locale === "ja") return ja_admin_launcher_when(inputs)
	return en_admin_launcher_when(inputs)
});
