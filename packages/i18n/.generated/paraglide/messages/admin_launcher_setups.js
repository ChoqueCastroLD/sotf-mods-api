/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_SetupsInputs */

const en_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installer runs`)
};

const es_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ejecuciones del instalador`)
};

const de_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installer-Starts`)
};

const fr_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Exécutions de l’installeur`)
};

const it_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Esecuzioni dell’installer`)
};

const nl_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installer-runs`)
};

const pl_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uruchomienia instalatora`)
};

const pt_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Execuções do instalador`)
};

const ru_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Запуски установщика`)
};

const sv_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationskörningar`)
};

const tr_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kurulum programı çalıştırmaları`)
};

const zh_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安装程序运行次数`)
};

const ja_admin_launcher_setups = /** @type {(inputs: Admin_Launcher_SetupsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`インストーラーの実行回数`)
};

/**
* | output |
* | --- |
* | "Installer runs" |
*
* @param {Admin_Launcher_SetupsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_setups = /** @type {((inputs?: Admin_Launcher_SetupsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_SetupsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_setups(inputs)
	if (locale === "de") return de_admin_launcher_setups(inputs)
	if (locale === "fr") return fr_admin_launcher_setups(inputs)
	if (locale === "it") return it_admin_launcher_setups(inputs)
	if (locale === "nl") return nl_admin_launcher_setups(inputs)
	if (locale === "pl") return pl_admin_launcher_setups(inputs)
	if (locale === "pt") return pt_admin_launcher_setups(inputs)
	if (locale === "ru") return ru_admin_launcher_setups(inputs)
	if (locale === "sv") return sv_admin_launcher_setups(inputs)
	if (locale === "tr") return tr_admin_launcher_setups(inputs)
	if (locale === "zh") return zh_admin_launcher_setups(inputs)
	if (locale === "ja") return ja_admin_launcher_setups(inputs)
	return en_admin_launcher_setups(inputs)
});
