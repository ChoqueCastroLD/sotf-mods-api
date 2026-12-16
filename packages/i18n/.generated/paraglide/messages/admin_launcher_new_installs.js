/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_New_InstallsInputs */

const en_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`New installs`)
};

const es_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Instalaciones nuevas`)
};

const de_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neue Installationen`)
};

const fr_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nouvelles installations`)
};

const it_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nuove installazioni`)
};

const nl_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nieuwe installaties`)
};

const pl_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nowe instalacje`)
};

const pt_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Novas instalações`)
};

const ru_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Новые установки`)
};

const sv_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nya installationer`)
};

const tr_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yeni kurulumlar`)
};

const zh_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`新增安装`)
};

const ja_admin_launcher_new_installs = /** @type {(inputs: Admin_Launcher_New_InstallsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`新規インストール`)
};

/**
* | output |
* | --- |
* | "New installs" |
*
* @param {Admin_Launcher_New_InstallsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_new_installs = /** @type {((inputs?: Admin_Launcher_New_InstallsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_New_InstallsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_new_installs(inputs)
	if (locale === "de") return de_admin_launcher_new_installs(inputs)
	if (locale === "fr") return fr_admin_launcher_new_installs(inputs)
	if (locale === "it") return it_admin_launcher_new_installs(inputs)
	if (locale === "nl") return nl_admin_launcher_new_installs(inputs)
	if (locale === "pl") return pl_admin_launcher_new_installs(inputs)
	if (locale === "pt") return pt_admin_launcher_new_installs(inputs)
	if (locale === "ru") return ru_admin_launcher_new_installs(inputs)
	if (locale === "sv") return sv_admin_launcher_new_installs(inputs)
	if (locale === "tr") return tr_admin_launcher_new_installs(inputs)
	if (locale === "zh") return zh_admin_launcher_new_installs(inputs)
	if (locale === "ja") return ja_admin_launcher_new_installs(inputs)
	return en_admin_launcher_new_installs(inputs)
});
