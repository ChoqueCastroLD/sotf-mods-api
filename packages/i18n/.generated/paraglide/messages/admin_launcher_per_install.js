/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ value: NonNullable<unknown> }} Admin_Launcher_Per_InstallInputs */

const en_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} per install`)
};

const es_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} por instalación`)
};

const de_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} pro Installation`)
};

const fr_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} par installation`)
};

const it_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} per installazione`)
};

const nl_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} per installatie`)
};

const pl_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} na instalację`)
};

const pt_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} por instalação`)
};

const ru_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} на установку`)
};

const sv_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.value} per installation`)
};

const tr_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Kurulum başına ${i?.value}`)
};

const zh_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`每次安装 ${i?.value}`)
};

const ja_admin_launcher_per_install = /** @type {(inputs: Admin_Launcher_Per_InstallInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`インストールあたり ${i?.value}`)
};

/**
* | output |
* | --- |
* | "{value} per install" |
*
* @param {Admin_Launcher_Per_InstallInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_per_install = /** @type {((inputs: Admin_Launcher_Per_InstallInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Per_InstallInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_per_install(inputs)
	if (locale === "de") return de_admin_launcher_per_install(inputs)
	if (locale === "fr") return fr_admin_launcher_per_install(inputs)
	if (locale === "it") return it_admin_launcher_per_install(inputs)
	if (locale === "nl") return nl_admin_launcher_per_install(inputs)
	if (locale === "pl") return pl_admin_launcher_per_install(inputs)
	if (locale === "pt") return pt_admin_launcher_per_install(inputs)
	if (locale === "ru") return ru_admin_launcher_per_install(inputs)
	if (locale === "sv") return sv_admin_launcher_per_install(inputs)
	if (locale === "tr") return tr_admin_launcher_per_install(inputs)
	if (locale === "zh") return zh_admin_launcher_per_install(inputs)
	if (locale === "ja") return ja_admin_launcher_per_install(inputs)
	return en_admin_launcher_per_install(inputs)
});
