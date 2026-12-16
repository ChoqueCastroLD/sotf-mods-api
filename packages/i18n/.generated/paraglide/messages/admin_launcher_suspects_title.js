/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Suspects_TitleInputs */

const en_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crashes by suspect mod`)
};

const es_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fallos por mod sospechoso`)
};

const de_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Abstürze nach verdächtigem Mod`)
};

const fr_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plantages par mod suspect`)
};

const it_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crash per mod sospetta`)
};

const nl_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Crashes per verdachte mod`)
};

const pl_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Awarie według podejrzanego moda`)
};

const pt_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Falhas por mod suspeito`)
};

const ru_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сбои по подозрительному моду`)
};

const sv_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Krascher per misstänkt mod`)
};

const tr_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şüpheli moda göre çökmeler`)
};

const zh_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`按嫌疑模组统计的崩溃`)
};

const ja_admin_launcher_suspects_title = /** @type {(inputs: Admin_Launcher_Suspects_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`原因と思われるモッド別のクラッシュ`)
};

/**
* | output |
* | --- |
* | "Crashes by suspect mod" |
*
* @param {Admin_Launcher_Suspects_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_suspects_title = /** @type {((inputs?: Admin_Launcher_Suspects_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Suspects_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_suspects_title(inputs)
	if (locale === "de") return de_admin_launcher_suspects_title(inputs)
	if (locale === "fr") return fr_admin_launcher_suspects_title(inputs)
	if (locale === "it") return it_admin_launcher_suspects_title(inputs)
	if (locale === "nl") return nl_admin_launcher_suspects_title(inputs)
	if (locale === "pl") return pl_admin_launcher_suspects_title(inputs)
	if (locale === "pt") return pt_admin_launcher_suspects_title(inputs)
	if (locale === "ru") return ru_admin_launcher_suspects_title(inputs)
	if (locale === "sv") return sv_admin_launcher_suspects_title(inputs)
	if (locale === "tr") return tr_admin_launcher_suspects_title(inputs)
	if (locale === "zh") return zh_admin_launcher_suspects_title(inputs)
	if (locale === "ja") return ja_admin_launcher_suspects_title(inputs)
	return en_admin_launcher_suspects_title(inputs)
});
