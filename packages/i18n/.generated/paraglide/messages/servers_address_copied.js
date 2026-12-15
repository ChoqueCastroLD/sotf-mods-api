/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Address_CopiedInputs */

const en_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Address copied`)
};

const es_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dirección copiada`)
};

const de_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresse kopiert`)
};

const fr_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresse copiée`)
};

const it_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Indirizzo copiato`)
};

const nl_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres gekopieerd`)
};

const pl_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres skopiowany`)
};

const pt_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Endereço copiado`)
};

const ru_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Адрес скопирован`)
};

const sv_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adressen kopierades`)
};

const tr_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres kopyalandı`)
};

const zh_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`地址已复制`)
};

const ja_servers_address_copied = /** @type {(inputs: Servers_Address_CopiedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アドレスをコピーしました`)
};

/**
* | output |
* | --- |
* | "Address copied" |
*
* @param {Servers_Address_CopiedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_address_copied = /** @type {((inputs?: Servers_Address_CopiedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Address_CopiedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_address_copied(inputs)
	if (locale === "de") return de_servers_address_copied(inputs)
	if (locale === "fr") return fr_servers_address_copied(inputs)
	if (locale === "it") return it_servers_address_copied(inputs)
	if (locale === "nl") return nl_servers_address_copied(inputs)
	if (locale === "pl") return pl_servers_address_copied(inputs)
	if (locale === "pt") return pt_servers_address_copied(inputs)
	if (locale === "ru") return ru_servers_address_copied(inputs)
	if (locale === "sv") return sv_servers_address_copied(inputs)
	if (locale === "tr") return tr_servers_address_copied(inputs)
	if (locale === "zh") return zh_servers_address_copied(inputs)
	if (locale === "ja") return ja_servers_address_copied(inputs)
	return en_servers_address_copied(inputs)
});
