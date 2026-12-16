/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Errors_HintInputs */

const en_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Error events sent by the launcher`)
};

const es_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eventos de error enviados por el launcher`)
};

const de_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vom Launcher gesendete Fehlerereignisse`)
};

const fr_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Événements d’erreur envoyés par le launcher`)
};

const it_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eventi di errore inviati dal launcher`)
};

const nl_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Foutgebeurtenissen die de launcher stuurt`)
};

const pl_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zdarzenia błędów wysłane przez launcher`)
};

const pt_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eventos de erro enviados pelo launcher`)
};

const ru_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`События ошибок, отправленные лаунчером`)
};

const sv_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Felhändelser som launchern skickat`)
};

const tr_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher’ın gönderdiği hata olayları`)
};

const zh_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器发送的错误事件`)
};

const ja_admin_launcher_errors_hint = /** @type {(inputs: Admin_Launcher_Errors_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーが送信したエラーイベント`)
};

/**
* | output |
* | --- |
* | "Error events sent by the launcher" |
*
* @param {Admin_Launcher_Errors_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_errors_hint = /** @type {((inputs?: Admin_Launcher_Errors_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Errors_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_errors_hint(inputs)
	if (locale === "de") return de_admin_launcher_errors_hint(inputs)
	if (locale === "fr") return fr_admin_launcher_errors_hint(inputs)
	if (locale === "it") return it_admin_launcher_errors_hint(inputs)
	if (locale === "nl") return nl_admin_launcher_errors_hint(inputs)
	if (locale === "pl") return pl_admin_launcher_errors_hint(inputs)
	if (locale === "pt") return pt_admin_launcher_errors_hint(inputs)
	if (locale === "ru") return ru_admin_launcher_errors_hint(inputs)
	if (locale === "sv") return sv_admin_launcher_errors_hint(inputs)
	if (locale === "tr") return tr_admin_launcher_errors_hint(inputs)
	if (locale === "zh") return zh_admin_launcher_errors_hint(inputs)
	if (locale === "ja") return ja_admin_launcher_errors_hint(inputs)
	return en_admin_launcher_errors_hint(inputs)
});
