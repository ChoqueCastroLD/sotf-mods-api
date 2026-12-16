/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_DownloadInputs */

const en_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download for Windows`)
};

const es_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Descargar para Windows`)
};

const de_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Für Windows herunterladen`)
};

const fr_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Télécharger pour Windows`)
};

const it_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scarica per Windows`)
};

const nl_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Downloaden voor Windows`)
};

const pl_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz dla Windows`)
};

const pt_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixar para Windows`)
};

const ru_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачать для Windows`)
};

const sv_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ladda ner för Windows`)
};

const tr_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows için indir`)
};

const zh_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`下载 Windows 版`)
};

const ja_launcher_download = /** @type {(inputs: Launcher_DownloadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Windows 版をダウンロード`)
};

/**
* | output |
* | --- |
* | "Download for Windows" |
*
* @param {Launcher_DownloadInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_download = /** @type {((inputs?: Launcher_DownloadInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_DownloadInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_download(inputs)
	if (locale === "de") return de_launcher_download(inputs)
	if (locale === "fr") return fr_launcher_download(inputs)
	if (locale === "it") return it_launcher_download(inputs)
	if (locale === "nl") return nl_launcher_download(inputs)
	if (locale === "pl") return pl_launcher_download(inputs)
	if (locale === "pt") return pt_launcher_download(inputs)
	if (locale === "ru") return ru_launcher_download(inputs)
	if (locale === "sv") return sv_launcher_download(inputs)
	if (locale === "tr") return tr_launcher_download(inputs)
	if (locale === "zh") return zh_launcher_download(inputs)
	if (locale === "ja") return ja_launcher_download(inputs)
	return en_launcher_download(inputs)
});
