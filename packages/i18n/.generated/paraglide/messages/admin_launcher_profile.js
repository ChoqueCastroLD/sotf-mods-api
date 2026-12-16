/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_ProfileInputs */

const en_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profile`)
};

const es_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Perfil`)
};

const de_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil`)
};

const fr_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil`)
};

const it_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profilo`)
};

const nl_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiel`)
};

const pl_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil`)
};

const pt_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Perfil`)
};

const ru_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Профиль`)
};

const sv_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil`)
};

const tr_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil`)
};

const zh_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`配置文件`)
};

const ja_admin_launcher_profile = /** @type {(inputs: Admin_Launcher_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロファイル`)
};

/**
* | output |
* | --- |
* | "Profile" |
*
* @param {Admin_Launcher_ProfileInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_profile = /** @type {((inputs?: Admin_Launcher_ProfileInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_ProfileInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_profile(inputs)
	if (locale === "de") return de_admin_launcher_profile(inputs)
	if (locale === "fr") return fr_admin_launcher_profile(inputs)
	if (locale === "it") return it_admin_launcher_profile(inputs)
	if (locale === "nl") return nl_admin_launcher_profile(inputs)
	if (locale === "pl") return pl_admin_launcher_profile(inputs)
	if (locale === "pt") return pt_admin_launcher_profile(inputs)
	if (locale === "ru") return ru_admin_launcher_profile(inputs)
	if (locale === "sv") return sv_admin_launcher_profile(inputs)
	if (locale === "tr") return tr_admin_launcher_profile(inputs)
	if (locale === "zh") return zh_admin_launcher_profile(inputs)
	if (locale === "ja") return ja_admin_launcher_profile(inputs)
	return en_admin_launcher_profile(inputs)
});
