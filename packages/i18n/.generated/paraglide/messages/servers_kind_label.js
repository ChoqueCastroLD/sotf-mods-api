/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Kind_LabelInputs */

const en_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type`)
};

const es_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo`)
};

const de_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

const fr_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type`)
};

const it_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo`)
};

const nl_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Type`)
};

const pl_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

const pt_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tipo`)
};

const ru_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Тип`)
};

const sv_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Typ`)
};

const tr_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tür`)
};

const zh_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`类型`)
};

const ja_servers_kind_label = /** @type {(inputs: Servers_Kind_LabelInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`種類`)
};

/**
* | output |
* | --- |
* | "Type" |
*
* @param {Servers_Kind_LabelInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_kind_label = /** @type {((inputs?: Servers_Kind_LabelInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Kind_LabelInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_kind_label(inputs)
	if (locale === "de") return de_servers_kind_label(inputs)
	if (locale === "fr") return fr_servers_kind_label(inputs)
	if (locale === "it") return it_servers_kind_label(inputs)
	if (locale === "nl") return nl_servers_kind_label(inputs)
	if (locale === "pl") return pl_servers_kind_label(inputs)
	if (locale === "pt") return pt_servers_kind_label(inputs)
	if (locale === "ru") return ru_servers_kind_label(inputs)
	if (locale === "sv") return sv_servers_kind_label(inputs)
	if (locale === "tr") return tr_servers_kind_label(inputs)
	if (locale === "zh") return zh_servers_kind_label(inputs)
	if (locale === "ja") return ja_servers_kind_label(inputs)
	return en_servers_kind_label(inputs)
});
