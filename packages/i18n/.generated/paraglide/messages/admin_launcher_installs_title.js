/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Installs_TitleInputs */

const en_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installs per day`)
};

const es_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalaciones por día`)
};

const de_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationen pro Tag`)
};

const fr_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installations par jour`)
};

const it_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installazioni al giorno`)
};

const nl_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installaties per dag`)
};

const pl_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalacje dziennie`)
};

const pt_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalações por dia`)
};

const ru_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установки по дням`)
};

const sv_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationer per dag`)
};

const tr_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Günlük kurulumlar`)
};

const zh_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`每日安装数`)
};

const ja_admin_launcher_installs_title = /** @type {(inputs: Admin_Launcher_Installs_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`日別インストール数`)
};

/**
* | output |
* | --- |
* | "Installs per day" |
*
* @param {Admin_Launcher_Installs_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_installs_title = /** @type {((inputs?: Admin_Launcher_Installs_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Installs_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_installs_title(inputs)
	if (locale === "de") return de_admin_launcher_installs_title(inputs)
	if (locale === "fr") return fr_admin_launcher_installs_title(inputs)
	if (locale === "it") return it_admin_launcher_installs_title(inputs)
	if (locale === "nl") return nl_admin_launcher_installs_title(inputs)
	if (locale === "pl") return pl_admin_launcher_installs_title(inputs)
	if (locale === "pt") return pt_admin_launcher_installs_title(inputs)
	if (locale === "ru") return ru_admin_launcher_installs_title(inputs)
	if (locale === "sv") return sv_admin_launcher_installs_title(inputs)
	if (locale === "tr") return tr_admin_launcher_installs_title(inputs)
	if (locale === "zh") return zh_admin_launcher_installs_title(inputs)
	if (locale === "ja") return ja_admin_launcher_installs_title(inputs)
	return en_admin_launcher_installs_title(inputs)
});
