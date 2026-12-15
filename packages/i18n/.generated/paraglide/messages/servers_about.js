/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_AboutInputs */

const en_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`About this server`)
};

const es_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sobre este servidor`)
};

const de_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Über diesen Server`)
};

const fr_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`À propos de ce serveur`)
};

const it_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Informazioni su questo server`)
};

const nl_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Over deze server`)
};

const pl_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`O tym serwerze`)
};

const pt_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sobre este servidor`)
};

const ru_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Об этом сервере`)
};

const sv_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Om servern`)
};

const tr_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu sunucu hakkında`)
};

const zh_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`关于此服务器`)
};

const ja_servers_about = /** @type {(inputs: Servers_AboutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このサーバーについて`)
};

/**
* | output |
* | --- |
* | "About this server" |
*
* @param {Servers_AboutInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_about = /** @type {((inputs?: Servers_AboutInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_AboutInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_about(inputs)
	if (locale === "de") return de_servers_about(inputs)
	if (locale === "fr") return fr_servers_about(inputs)
	if (locale === "it") return it_servers_about(inputs)
	if (locale === "nl") return nl_servers_about(inputs)
	if (locale === "pl") return pl_servers_about(inputs)
	if (locale === "pt") return pt_servers_about(inputs)
	if (locale === "ru") return ru_servers_about(inputs)
	if (locale === "sv") return sv_servers_about(inputs)
	if (locale === "tr") return tr_servers_about(inputs)
	if (locale === "zh") return zh_servers_about(inputs)
	if (locale === "ja") return ja_servers_about(inputs)
	return en_servers_about(inputs)
});
