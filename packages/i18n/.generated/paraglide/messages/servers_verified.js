/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_VerifiedInputs */

const en_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verified on Steam`)
};

const es_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verificado en Steam`)
};

const de_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Auf Steam verifiziert`)
};

const fr_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vérifié sur Steam`)
};

const it_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verificato su Steam`)
};

const nl_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Geverifieerd op Steam`)
};

const pl_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zweryfikowany na Steam`)
};

const pt_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verificado na Steam`)
};

const ru_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Проверен в Steam`)
};

const sv_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verifierad på Steam`)
};

const tr_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam’de doğrulandı`)
};

const zh_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`已在 Steam 上验证`)
};

const ja_servers_verified = /** @type {(inputs: Servers_VerifiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Steam で確認済み`)
};

/**
* | output |
* | --- |
* | "Verified on Steam" |
*
* @param {Servers_VerifiedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_verified = /** @type {((inputs?: Servers_VerifiedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_VerifiedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_verified(inputs)
	if (locale === "de") return de_servers_verified(inputs)
	if (locale === "fr") return fr_servers_verified(inputs)
	if (locale === "it") return it_servers_verified(inputs)
	if (locale === "nl") return nl_servers_verified(inputs)
	if (locale === "pl") return pl_servers_verified(inputs)
	if (locale === "pt") return pt_servers_verified(inputs)
	if (locale === "ru") return ru_servers_verified(inputs)
	if (locale === "sv") return sv_servers_verified(inputs)
	if (locale === "tr") return tr_servers_verified(inputs)
	if (locale === "zh") return zh_servers_verified(inputs)
	if (locale === "ja") return ja_servers_verified(inputs)
	return en_servers_verified(inputs)
});
