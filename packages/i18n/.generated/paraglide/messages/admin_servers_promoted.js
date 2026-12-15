/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_PromotedInputs */

const en_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Promoted`)
};

const es_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Promocionado`)
};

const de_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hervorgehoben`)
};

const fr_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mis en avant`)
};

const it_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Promosso`)
};

const nl_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gepromoot`)
};

const pl_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Promowany`)
};

const pt_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Promovido`)
};

const ru_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Продвигается`)
};

const sv_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Framhävd`)
};

const tr_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tanıtılıyor`)
};

const zh_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`推广中`)
};

const ja_admin_servers_promoted = /** @type {(inputs: Admin_Servers_PromotedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プロモーション中`)
};

/**
* | output |
* | --- |
* | "Promoted" |
*
* @param {Admin_Servers_PromotedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_promoted = /** @type {((inputs?: Admin_Servers_PromotedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_PromotedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_promoted(inputs)
	if (locale === "de") return de_admin_servers_promoted(inputs)
	if (locale === "fr") return fr_admin_servers_promoted(inputs)
	if (locale === "it") return it_admin_servers_promoted(inputs)
	if (locale === "nl") return nl_admin_servers_promoted(inputs)
	if (locale === "pl") return pl_admin_servers_promoted(inputs)
	if (locale === "pt") return pt_admin_servers_promoted(inputs)
	if (locale === "ru") return ru_admin_servers_promoted(inputs)
	if (locale === "sv") return sv_admin_servers_promoted(inputs)
	if (locale === "tr") return tr_admin_servers_promoted(inputs)
	if (locale === "zh") return zh_admin_servers_promoted(inputs)
	if (locale === "ja") return ja_admin_servers_promoted(inputs)
	return en_admin_servers_promoted(inputs)
});
