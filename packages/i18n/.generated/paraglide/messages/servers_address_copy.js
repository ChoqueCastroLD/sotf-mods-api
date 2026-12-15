/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Address_CopyInputs */

const en_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copy address`)
};

const es_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copiar dirección`)
};

const de_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresse kopieren`)
};

const fr_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copier l’adresse`)
};

const it_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copia indirizzo`)
};

const nl_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adres kopiëren`)
};

const pl_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiuj adres`)
};

const pt_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Copiar endereço`)
};

const ru_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скопировать адрес`)
};

const sv_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kopiera adress`)
};

const tr_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Adresi kopyala`)
};

const zh_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`复制地址`)
};

const ja_servers_address_copy = /** @type {(inputs: Servers_Address_CopyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アドレスをコピー`)
};

/**
* | output |
* | --- |
* | "Copy address" |
*
* @param {Servers_Address_CopyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_address_copy = /** @type {((inputs?: Servers_Address_CopyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Address_CopyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_address_copy(inputs)
	if (locale === "de") return de_servers_address_copy(inputs)
	if (locale === "fr") return fr_servers_address_copy(inputs)
	if (locale === "it") return it_servers_address_copy(inputs)
	if (locale === "nl") return nl_servers_address_copy(inputs)
	if (locale === "pl") return pl_servers_address_copy(inputs)
	if (locale === "pt") return pt_servers_address_copy(inputs)
	if (locale === "ru") return ru_servers_address_copy(inputs)
	if (locale === "sv") return sv_servers_address_copy(inputs)
	if (locale === "tr") return tr_servers_address_copy(inputs)
	if (locale === "zh") return zh_servers_address_copy(inputs)
	if (locale === "ja") return ja_servers_address_copy(inputs)
	return en_servers_address_copy(inputs)
});
