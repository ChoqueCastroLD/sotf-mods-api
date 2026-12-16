/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Usage_TitleInputs */

const en_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessions and hours played`)
};

const es_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sesiones y horas jugadas`)
};

const de_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sitzungen und gespielte Stunden`)
};

const fr_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessions et heures jouées`)
};

const it_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessioni e ore giocate`)
};

const nl_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessies en gespeelde uren`)
};

const pl_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sesje i godziny gry`)
};

const pt_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessões e horas jogadas`)
};

const ru_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сессии и часы в игре`)
};

const sv_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sessioner och speltimmar`)
};

const tr_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oturumlar ve oynanan saat`)
};

const zh_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`会话与游戏时长`)
};

const ja_admin_launcher_usage_title = /** @type {(inputs: Admin_Launcher_Usage_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`セッションとプレイ時間`)
};

/**
* | output |
* | --- |
* | "Sessions and hours played" |
*
* @param {Admin_Launcher_Usage_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_usage_title = /** @type {((inputs?: Admin_Launcher_Usage_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Usage_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_usage_title(inputs)
	if (locale === "de") return de_admin_launcher_usage_title(inputs)
	if (locale === "fr") return fr_admin_launcher_usage_title(inputs)
	if (locale === "it") return it_admin_launcher_usage_title(inputs)
	if (locale === "nl") return nl_admin_launcher_usage_title(inputs)
	if (locale === "pl") return pl_admin_launcher_usage_title(inputs)
	if (locale === "pt") return pt_admin_launcher_usage_title(inputs)
	if (locale === "ru") return ru_admin_launcher_usage_title(inputs)
	if (locale === "sv") return sv_admin_launcher_usage_title(inputs)
	if (locale === "tr") return tr_admin_launcher_usage_title(inputs)
	if (locale === "zh") return zh_admin_launcher_usage_title(inputs)
	if (locale === "ja") return ja_admin_launcher_usage_title(inputs)
	return en_admin_launcher_usage_title(inputs)
});
