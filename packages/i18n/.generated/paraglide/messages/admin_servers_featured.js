/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_FeaturedInputs */

const en_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Featured`)
};

const es_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Destacado`)
};

const de_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hervorgehoben`)
};

const fr_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mis en avant`)
};

const it_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`In evidenza`)
};

const nl_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uitgelicht`)
};

const pl_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wyróżniony`)
};

const pt_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Em destaque`)
};

const ru_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Избранный`)
};

const sv_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utvald`)
};

const tr_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Öne çıkan`)
};

const zh_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`推荐`)
};

const ja_admin_servers_featured = /** @type {(inputs: Admin_Servers_FeaturedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`注目`)
};

/**
* | output |
* | --- |
* | "Featured" |
*
* @param {Admin_Servers_FeaturedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_featured = /** @type {((inputs?: Admin_Servers_FeaturedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_FeaturedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_featured(inputs)
	if (locale === "de") return de_admin_servers_featured(inputs)
	if (locale === "fr") return fr_admin_servers_featured(inputs)
	if (locale === "it") return it_admin_servers_featured(inputs)
	if (locale === "nl") return nl_admin_servers_featured(inputs)
	if (locale === "pl") return pl_admin_servers_featured(inputs)
	if (locale === "pt") return pt_admin_servers_featured(inputs)
	if (locale === "ru") return ru_admin_servers_featured(inputs)
	if (locale === "sv") return sv_admin_servers_featured(inputs)
	if (locale === "tr") return tr_admin_servers_featured(inputs)
	if (locale === "zh") return zh_admin_servers_featured(inputs)
	if (locale === "ja") return ja_admin_servers_featured(inputs)
	return en_admin_servers_featured(inputs)
});
