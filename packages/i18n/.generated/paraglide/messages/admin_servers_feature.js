/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_FeatureInputs */

const en_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Feature`)
};

const es_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Destacar`)
};

const de_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hervorheben`)
};

const fr_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mettre en avant`)
};

const it_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Metti in evidenza`)
};

const nl_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uitlichten`)
};

const pl_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wyróżnij`)
};

const pt_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Destacar`)
};

const ru_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`В избранное`)
};

const sv_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lyft fram`)
};

const tr_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öne çıkar`)
};

const zh_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`设为推荐`)
};

const ja_admin_servers_feature = /** @type {(inputs: Admin_Servers_FeatureInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`注目に設定`)
};

/**
* | output |
* | --- |
* | "Feature" |
*
* @param {Admin_Servers_FeatureInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_feature = /** @type {((inputs?: Admin_Servers_FeatureInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_FeatureInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_feature(inputs)
	if (locale === "de") return de_admin_servers_feature(inputs)
	if (locale === "fr") return fr_admin_servers_feature(inputs)
	if (locale === "it") return it_admin_servers_feature(inputs)
	if (locale === "nl") return nl_admin_servers_feature(inputs)
	if (locale === "pl") return pl_admin_servers_feature(inputs)
	if (locale === "pt") return pt_admin_servers_feature(inputs)
	if (locale === "ru") return ru_admin_servers_feature(inputs)
	if (locale === "sv") return sv_admin_servers_feature(inputs)
	if (locale === "tr") return tr_admin_servers_feature(inputs)
	if (locale === "zh") return zh_admin_servers_feature(inputs)
	if (locale === "ja") return ja_admin_servers_feature(inputs)
	return en_admin_servers_feature(inputs)
});
