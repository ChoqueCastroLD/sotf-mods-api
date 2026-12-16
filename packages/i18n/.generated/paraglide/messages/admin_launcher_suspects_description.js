/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Suspects_DescriptionInputs */

const en_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods the launcher blamed in crash and error reports of the period.`)
};

const es_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods que el launcher señaló en los informes de fallos y errores del periodo.`)
};

const de_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods, die der Launcher in Absturz- und Fehlerberichten des Zeitraums verdächtigt hat.`)
};

const fr_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods mis en cause par le launcher dans les rapports de plantage et d’erreur de la période.`)
};

const it_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod che il launcher ha indicato nei report di crash ed errore del periodo.`)
};

const nl_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods die de launcher aanwees in crash- en foutrapporten van de periode.`)
};

const pl_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mody wskazane przez launcher w raportach o awariach i błędach z okresu.`)
};

const pt_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods apontados pelo launcher nos relatórios de falha e de erro do período.`)
};

const ru_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Моды, на которые лаунчер указал в отчётах о сбоях и ошибках за период.`)
};

const sv_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods som launchern pekade ut i kraschrapporter och felrapporter under perioden.`)
};

const tr_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcının dönemdeki çökme ve hata raporlarında suçladığı modlar.`)
};

const zh_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器在期间内的崩溃和错误报告中指出的模组。`)
};

const ja_admin_launcher_suspects_description = /** @type {(inputs: Admin_Launcher_Suspects_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`期間内のクラッシュとエラーのレポートでランチャーが原因と判断したモッド。`)
};

/**
* | output |
* | --- |
* | "Mods the launcher blamed in crash and error reports of the period." |
*
* @param {Admin_Launcher_Suspects_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_suspects_description = /** @type {((inputs?: Admin_Launcher_Suspects_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Suspects_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_suspects_description(inputs)
	if (locale === "de") return de_admin_launcher_suspects_description(inputs)
	if (locale === "fr") return fr_admin_launcher_suspects_description(inputs)
	if (locale === "it") return it_admin_launcher_suspects_description(inputs)
	if (locale === "nl") return nl_admin_launcher_suspects_description(inputs)
	if (locale === "pl") return pl_admin_launcher_suspects_description(inputs)
	if (locale === "pt") return pt_admin_launcher_suspects_description(inputs)
	if (locale === "ru") return ru_admin_launcher_suspects_description(inputs)
	if (locale === "sv") return sv_admin_launcher_suspects_description(inputs)
	if (locale === "tr") return tr_admin_launcher_suspects_description(inputs)
	if (locale === "zh") return zh_admin_launcher_suspects_description(inputs)
	if (locale === "ja") return ja_admin_launcher_suspects_description(inputs)
	return en_admin_launcher_suspects_description(inputs)
});
