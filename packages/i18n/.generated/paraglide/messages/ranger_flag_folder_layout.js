/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ranger_Flag_Folder_LayoutInputs */

const en_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wrong folder layout`)
};

const es_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Estructura de carpetas incorrecta`)
};

const de_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Falsche Ordnerstruktur`)
};

const fr_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mauvaise arborescence`)
};

const it_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Struttura delle cartelle errata`)
};

const nl_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verkeerde mapindeling`)
};

const pl_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zły układ folderów`)
};

const pt_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Estrutura de pastas errada`)
};

const ru_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Неверная структура папок`)
};

const sv_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fel mappstruktur`)
};

const tr_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yanlış klasör düzeni`)
};

const zh_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`文件夹结构错误`)
};

const ja_ranger_flag_folder_layout = /** @type {(inputs: Ranger_Flag_Folder_LayoutInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`フォルダー構成が正しくない`)
};

/**
* | output |
* | --- |
* | "Wrong folder layout" |
*
* @param {Ranger_Flag_Folder_LayoutInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_flag_folder_layout = /** @type {((inputs?: Ranger_Flag_Folder_LayoutInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Flag_Folder_LayoutInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_flag_folder_layout(inputs)
	if (locale === "de") return de_ranger_flag_folder_layout(inputs)
	if (locale === "fr") return fr_ranger_flag_folder_layout(inputs)
	if (locale === "it") return it_ranger_flag_folder_layout(inputs)
	if (locale === "nl") return nl_ranger_flag_folder_layout(inputs)
	if (locale === "pl") return pl_ranger_flag_folder_layout(inputs)
	if (locale === "pt") return pt_ranger_flag_folder_layout(inputs)
	if (locale === "ru") return ru_ranger_flag_folder_layout(inputs)
	if (locale === "sv") return sv_ranger_flag_folder_layout(inputs)
	if (locale === "tr") return tr_ranger_flag_folder_layout(inputs)
	if (locale === "zh") return zh_ranger_flag_folder_layout(inputs)
	if (locale === "ja") return ja_ranger_flag_folder_layout(inputs)
	return en_ranger_flag_folder_layout(inputs)
});
