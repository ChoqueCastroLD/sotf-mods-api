/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Empty_TitleInputs */

const en_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No launcher data yet`)
};

const es_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aún no hay datos del launcher`)
};

const de_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Noch keine Launcher-Daten`)
};

const fr_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pas encore de données du launcher`)
};

const it_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ancora nessun dato del launcher`)
};

const nl_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nog geen launcherdata`)
};

const pl_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Brak danych z launchera`)
};

const pt_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ainda não há dados do launcher`)
};

const ru_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Данных лаунчера пока нет`)
};

const sv_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga launcher-data ännu`)
};

const tr_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Henüz başlatıcı verisi yok`)
};

const zh_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`还没有启动器数据`)
};

const ja_admin_launcher_empty_title = /** @type {(inputs: Admin_Launcher_Empty_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーのデータはまだありません`)
};

/**
* | output |
* | --- |
* | "No launcher data yet" |
*
* @param {Admin_Launcher_Empty_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_empty_title = /** @type {((inputs?: Admin_Launcher_Empty_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Empty_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_empty_title(inputs)
	if (locale === "de") return de_admin_launcher_empty_title(inputs)
	if (locale === "fr") return fr_admin_launcher_empty_title(inputs)
	if (locale === "it") return it_admin_launcher_empty_title(inputs)
	if (locale === "nl") return nl_admin_launcher_empty_title(inputs)
	if (locale === "pl") return pl_admin_launcher_empty_title(inputs)
	if (locale === "pt") return pt_admin_launcher_empty_title(inputs)
	if (locale === "ru") return ru_admin_launcher_empty_title(inputs)
	if (locale === "sv") return sv_admin_launcher_empty_title(inputs)
	if (locale === "tr") return tr_admin_launcher_empty_title(inputs)
	if (locale === "zh") return zh_admin_launcher_empty_title(inputs)
	if (locale === "ja") return ja_admin_launcher_empty_title(inputs)
	return en_admin_launcher_empty_title(inputs)
});
