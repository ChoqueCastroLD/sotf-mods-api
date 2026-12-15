/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_VerifiedInputs */

const en_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verified on Steam`)
};

const es_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verificado en Steam`)
};

const de_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auf Steam verifiziert`)
};

const fr_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vérifié sur Steam`)
};

const it_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verificato su Steam`)
};

const nl_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geverifieerd op Steam`)
};

const pl_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zweryfikowany na Steam`)
};

const pt_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verificado na Steam`)
};

const ru_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверен в Steam`)
};

const sv_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verifierad på Steam`)
};

const tr_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam’de doğrulandı`)
};

const zh_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已在 Steam 上验证`)
};

const ja_admin_servers_verified = /** @type {(inputs: Admin_Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam で確認済み`)
};

/**
* | output |
* | --- |
* | "Verified on Steam" |
*
* @param {Admin_Servers_VerifiedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_verified = /** @type {((inputs?: Admin_Servers_VerifiedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_VerifiedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_verified(inputs)
	if (locale === "de") return de_admin_servers_verified(inputs)
	if (locale === "fr") return fr_admin_servers_verified(inputs)
	if (locale === "it") return it_admin_servers_verified(inputs)
	if (locale === "nl") return nl_admin_servers_verified(inputs)
	if (locale === "pl") return pl_admin_servers_verified(inputs)
	if (locale === "pt") return pt_admin_servers_verified(inputs)
	if (locale === "ru") return ru_admin_servers_verified(inputs)
	if (locale === "sv") return sv_admin_servers_verified(inputs)
	if (locale === "tr") return tr_admin_servers_verified(inputs)
	if (locale === "zh") return zh_admin_servers_verified(inputs)
	if (locale === "ja") return ja_admin_servers_verified(inputs)
	return en_admin_servers_verified(inputs)
});
