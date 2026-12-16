/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_InstallsInputs */

const en_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installs`)
};

const es_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalaciones`)
};

const de_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationen`)
};

const fr_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installations`)
};

const it_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installazioni`)
};

const nl_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installaties`)
};

const pl_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalacje`)
};

const pt_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalações`)
};

const ru_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Установки`)
};

const sv_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Installationer`)
};

const tr_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kurulumlar`)
};

const zh_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`安装数`)
};

const ja_admin_launcher_installs = /** @type {(inputs: Admin_Launcher_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`インストール数`)
};

/**
* | output |
* | --- |
* | "Installs" |
*
* @param {Admin_Launcher_InstallsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_installs = /** @type {((inputs?: Admin_Launcher_InstallsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_InstallsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_installs(inputs)
	if (locale === "de") return de_admin_launcher_installs(inputs)
	if (locale === "fr") return fr_admin_launcher_installs(inputs)
	if (locale === "it") return it_admin_launcher_installs(inputs)
	if (locale === "nl") return nl_admin_launcher_installs(inputs)
	if (locale === "pl") return pl_admin_launcher_installs(inputs)
	if (locale === "pt") return pt_admin_launcher_installs(inputs)
	if (locale === "ru") return ru_admin_launcher_installs(inputs)
	if (locale === "sv") return sv_admin_launcher_installs(inputs)
	if (locale === "tr") return tr_admin_launcher_installs(inputs)
	if (locale === "zh") return zh_admin_launcher_installs(inputs)
	if (locale === "ja") return ja_admin_launcher_installs(inputs)
	return en_admin_launcher_installs(inputs)
});
