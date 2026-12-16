/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Manual_2Inputs */

const en_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download the zip of the latest release from GitHub.`)
};

const es_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Descarga el zip de la última versión desde GitHub.`)
};

const de_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lade die Zip-Datei der neuesten Version von GitHub herunter.`)
};

const fr_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Téléchargez le zip de la dernière version sur GitHub.`)
};

const it_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scarica lo zip dell’ultima versione da GitHub.`)
};

const nl_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download de zip van de nieuwste release van GitHub.`)
};

const pl_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz plik zip najnowszej wersji z GitHub.`)
};

const pt_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixe o zip da versão mais recente no GitHub.`)
};

const ru_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачайте zip последнего релиза с GitHub.`)
};

const sv_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ladda ned zip-filen med den senaste versionen från GitHub.`)
};

const tr_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub'dan en son sürümün zip dosyasını indir.`)
};

const zh_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`从 GitHub 下载最新版本的 zip。`)
};

const ja_launcher_manual_2 = /** @type {(inputs: Launcher_Manual_2Inputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub から最新リリースの zip をダウンロードします。`)
};

/**
* | output |
* | --- |
* | "Download the zip of the latest release from GitHub." |
*
* @param {Launcher_Manual_2Inputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_manual_2 = /** @type {((inputs?: Launcher_Manual_2Inputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Manual_2Inputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_manual_2(inputs)
	if (locale === "de") return de_launcher_manual_2(inputs)
	if (locale === "fr") return fr_launcher_manual_2(inputs)
	if (locale === "it") return it_launcher_manual_2(inputs)
	if (locale === "nl") return nl_launcher_manual_2(inputs)
	if (locale === "pl") return pl_launcher_manual_2(inputs)
	if (locale === "pt") return pt_launcher_manual_2(inputs)
	if (locale === "ru") return ru_launcher_manual_2(inputs)
	if (locale === "sv") return sv_launcher_manual_2(inputs)
	if (locale === "tr") return tr_launcher_manual_2(inputs)
	if (locale === "zh") return zh_launcher_manual_2(inputs)
	if (locale === "ja") return ja_launcher_manual_2(inputs)
	return en_launcher_manual_2(inputs)
});
