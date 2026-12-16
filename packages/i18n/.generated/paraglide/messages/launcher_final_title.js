/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Final_TitleInputs */

const en_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Get SotF Mods Launcher`)
};

const es_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consigue SotF Mods Launcher`)
};

const de_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher holen`)
};

const fr_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Obtenir SotF Mods Launcher`)
};

const it_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scarica SotF Mods Launcher`)
};

const nl_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download SotF Mods Launcher`)
};

const pl_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz SotF Mods Launcher`)
};

const pt_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixe o SotF Mods Launcher`)
};

const ru_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачать SotF Mods Launcher`)
};

const sv_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hämta SotF Mods Launcher`)
};

const tr_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher'ı edin`)
};

const zh_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`获取 SotF Mods Launcher`)
};

const ja_launcher_final_title = /** @type {(inputs: Launcher_Final_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher を入手`)
};

/**
* | output |
* | --- |
* | "Get SotF Mods Launcher" |
*
* @param {Launcher_Final_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_final_title = /** @type {((inputs?: Launcher_Final_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Final_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_final_title(inputs)
	if (locale === "de") return de_launcher_final_title(inputs)
	if (locale === "fr") return fr_launcher_final_title(inputs)
	if (locale === "it") return it_launcher_final_title(inputs)
	if (locale === "nl") return nl_launcher_final_title(inputs)
	if (locale === "pl") return pl_launcher_final_title(inputs)
	if (locale === "pt") return pt_launcher_final_title(inputs)
	if (locale === "ru") return ru_launcher_final_title(inputs)
	if (locale === "sv") return sv_launcher_final_title(inputs)
	if (locale === "tr") return tr_launcher_final_title(inputs)
	if (locale === "zh") return zh_launcher_final_title(inputs)
	if (locale === "ja") return ja_launcher_final_title(inputs)
	return en_launcher_final_title(inputs)
});
