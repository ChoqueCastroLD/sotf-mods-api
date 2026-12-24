/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_With_ModInputs */

const en_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers that run`)
};

const es_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores que usan`)
};

const de_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server mit`)
};

const fr_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serveurs avec`)
};

const it_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server con`)
};

const nl_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers met`)
};

const pl_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery z modem`)
};

const pt_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores com`)
};

const ru_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы с модом`)
};

const sv_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar med`)
};

const tr_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şu modu kullanan sunucular:`)
};

const zh_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`使用该模组的服务器：`)
};

const ja_servers_with_mod = /** @type {(inputs: Servers_With_ModInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`この MOD を使うサーバー：`)
};

/**
* | output |
* | --- |
* | "Servers that run" |
*
* @param {Servers_With_ModInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_with_mod = /** @type {((inputs?: Servers_With_ModInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_With_ModInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_with_mod(inputs)
	if (locale === "de") return de_servers_with_mod(inputs)
	if (locale === "fr") return fr_servers_with_mod(inputs)
	if (locale === "it") return it_servers_with_mod(inputs)
	if (locale === "nl") return nl_servers_with_mod(inputs)
	if (locale === "pl") return pl_servers_with_mod(inputs)
	if (locale === "pt") return pt_servers_with_mod(inputs)
	if (locale === "ru") return ru_servers_with_mod(inputs)
	if (locale === "sv") return sv_servers_with_mod(inputs)
	if (locale === "tr") return tr_servers_with_mod(inputs)
	if (locale === "zh") return zh_servers_with_mod(inputs)
	if (locale === "ja") return ja_servers_with_mod(inputs)
	return en_servers_with_mod(inputs)
});
