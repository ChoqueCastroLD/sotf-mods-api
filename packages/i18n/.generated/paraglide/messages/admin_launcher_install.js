/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_InstallInputs */

const en_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Install id`)
};

const es_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Id de instalación`)
};

const de_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installations-ID`)
};

const fr_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ID d’installation`)
};

const it_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ID installazione`)
};

const nl_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installatie-id`)
};

const pl_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ID instalacji`)
};

const pt_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ID da instalação`)
};

const ru_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ID установки`)
};

const sv_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installations-id`)
};

const tr_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kurulum kimliği`)
};

const zh_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安装 ID`)
};

const ja_admin_launcher_install = /** @type {(inputs: Admin_Launcher_InstallInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`インストール ID`)
};

/**
* | output |
* | --- |
* | "Install id" |
*
* @param {Admin_Launcher_InstallInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_install = /** @type {((inputs?: Admin_Launcher_InstallInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_InstallInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_install(inputs)
	if (locale === "de") return de_admin_launcher_install(inputs)
	if (locale === "fr") return fr_admin_launcher_install(inputs)
	if (locale === "it") return it_admin_launcher_install(inputs)
	if (locale === "nl") return nl_admin_launcher_install(inputs)
	if (locale === "pl") return pl_admin_launcher_install(inputs)
	if (locale === "pt") return pt_admin_launcher_install(inputs)
	if (locale === "ru") return ru_admin_launcher_install(inputs)
	if (locale === "sv") return sv_admin_launcher_install(inputs)
	if (locale === "tr") return tr_admin_launcher_install(inputs)
	if (locale === "zh") return zh_admin_launcher_install(inputs)
	if (locale === "ja") return ja_admin_launcher_install(inputs)
	return en_admin_launcher_install(inputs)
});
