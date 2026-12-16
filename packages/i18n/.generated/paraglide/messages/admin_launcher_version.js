/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_VersionInputs */

const en_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const es_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const de_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const fr_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const it_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const nl_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const pl_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const pt_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const ru_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лаунчер`)
};

const sv_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher`)
};

const tr_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcı`)
};

const zh_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`启动器`)
};

const ja_admin_launcher_version = /** @type {(inputs: Admin_Launcher_VersionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャー`)
};

/**
* | output |
* | --- |
* | "Launcher" |
*
* @param {Admin_Launcher_VersionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_version = /** @type {((inputs?: Admin_Launcher_VersionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_VersionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_version(inputs)
	if (locale === "de") return de_admin_launcher_version(inputs)
	if (locale === "fr") return fr_admin_launcher_version(inputs)
	if (locale === "it") return it_admin_launcher_version(inputs)
	if (locale === "nl") return nl_admin_launcher_version(inputs)
	if (locale === "pl") return pl_admin_launcher_version(inputs)
	if (locale === "pt") return pt_admin_launcher_version(inputs)
	if (locale === "ru") return ru_admin_launcher_version(inputs)
	if (locale === "sv") return sv_admin_launcher_version(inputs)
	if (locale === "tr") return tr_admin_launcher_version(inputs)
	if (locale === "zh") return zh_admin_launcher_version(inputs)
	if (locale === "ja") return ja_admin_launcher_version(inputs)
	return en_admin_launcher_version(inputs)
});
