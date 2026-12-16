/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_By_ProfileInputs */

const en_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profile type`)
};

const es_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo de perfil`)
};

const de_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiltyp`)
};

const fr_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type de profil`)
};

const it_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo di profilo`)
};

const nl_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profieltype`)
};

const pl_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ profilu`)
};

const pt_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo de perfil`)
};

const ru_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип профиля`)
};

const sv_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profiltyp`)
};

const tr_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Profil türü`)
};

const zh_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`配置文件类型`)
};

const ja_admin_launcher_by_profile = /** @type {(inputs: Admin_Launcher_By_ProfileInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロファイルの種類`)
};

/**
* | output |
* | --- |
* | "Profile type" |
*
* @param {Admin_Launcher_By_ProfileInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_by_profile = /** @type {((inputs?: Admin_Launcher_By_ProfileInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_By_ProfileInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_by_profile(inputs)
	if (locale === "de") return de_admin_launcher_by_profile(inputs)
	if (locale === "fr") return fr_admin_launcher_by_profile(inputs)
	if (locale === "it") return it_admin_launcher_by_profile(inputs)
	if (locale === "nl") return nl_admin_launcher_by_profile(inputs)
	if (locale === "pl") return pl_admin_launcher_by_profile(inputs)
	if (locale === "pt") return pt_admin_launcher_by_profile(inputs)
	if (locale === "ru") return ru_admin_launcher_by_profile(inputs)
	if (locale === "sv") return sv_admin_launcher_by_profile(inputs)
	if (locale === "tr") return tr_admin_launcher_by_profile(inputs)
	if (locale === "zh") return zh_admin_launcher_by_profile(inputs)
	if (locale === "ja") return ja_admin_launcher_by_profile(inputs)
	return en_admin_launcher_by_profile(inputs)
});
