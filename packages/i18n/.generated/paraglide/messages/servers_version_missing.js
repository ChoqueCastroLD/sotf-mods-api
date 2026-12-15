/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Version_MissingInputs */

const en_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`This version cannot be downloaded`)
};

const es_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Esta versión no se puede descargar`)
};

const de_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Diese Version kann nicht heruntergeladen werden`)
};

const fr_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Cette version ne peut pas être téléchargée`)
};

const it_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Questa versione non si può scaricare`)
};

const nl_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Deze versie kan niet worden gedownload`)
};

const pl_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tej wersji nie można pobrać`)
};

const pt_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Esta versão não pode ser baixada`)
};

const ru_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Эту версию нельзя скачать`)
};

const sv_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Den här versionen går inte att ladda ner`)
};

const tr_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bu sürüm indirilemiyor`)
};

const zh_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`此版本无法下载`)
};

const ja_servers_version_missing = /** @type {(inputs: Servers_Version_MissingInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`このバージョンはダウンロードできません`)
};

/**
* | output |
* | --- |
* | "This version cannot be downloaded" |
*
* @param {Servers_Version_MissingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_version_missing = /** @type {((inputs?: Servers_Version_MissingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Version_MissingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_version_missing(inputs)
	if (locale === "de") return de_servers_version_missing(inputs)
	if (locale === "fr") return fr_servers_version_missing(inputs)
	if (locale === "it") return it_servers_version_missing(inputs)
	if (locale === "nl") return nl_servers_version_missing(inputs)
	if (locale === "pl") return pl_servers_version_missing(inputs)
	if (locale === "pt") return pt_servers_version_missing(inputs)
	if (locale === "ru") return ru_servers_version_missing(inputs)
	if (locale === "sv") return sv_servers_version_missing(inputs)
	if (locale === "tr") return tr_servers_version_missing(inputs)
	if (locale === "zh") return zh_servers_version_missing(inputs)
	if (locale === "ja") return ja_servers_version_missing(inputs)
	return en_servers_version_missing(inputs)
});
