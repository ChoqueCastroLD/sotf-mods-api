/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Kind_DedicatedInputs */

const en_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicated`)
};

const es_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicado`)
};

const de_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dediziert`)
};

const fr_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dédié`)
};

const it_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicato`)
};

const nl_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicated`)
};

const pl_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedykowany`)
};

const pt_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedicado`)
};

const ru_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Выделенный`)
};

const sv_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dedikerad`)
};

const tr_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Özel`)
};

const zh_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`专用服务器`)
};

const ja_servers_kind_dedicated = /** @type {(inputs: Servers_Kind_DedicatedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`専用サーバー`)
};

/**
* | output |
* | --- |
* | "Dedicated" |
*
* @param {Servers_Kind_DedicatedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_kind_dedicated = /** @type {((inputs?: Servers_Kind_DedicatedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Kind_DedicatedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_kind_dedicated(inputs)
	if (locale === "de") return de_servers_kind_dedicated(inputs)
	if (locale === "fr") return fr_servers_kind_dedicated(inputs)
	if (locale === "it") return it_servers_kind_dedicated(inputs)
	if (locale === "nl") return nl_servers_kind_dedicated(inputs)
	if (locale === "pl") return pl_servers_kind_dedicated(inputs)
	if (locale === "pt") return pt_servers_kind_dedicated(inputs)
	if (locale === "ru") return ru_servers_kind_dedicated(inputs)
	if (locale === "sv") return sv_servers_kind_dedicated(inputs)
	if (locale === "tr") return tr_servers_kind_dedicated(inputs)
	if (locale === "zh") return zh_servers_kind_dedicated(inputs)
	if (locale === "ja") return ja_servers_kind_dedicated(inputs)
	return en_servers_kind_dedicated(inputs)
});
