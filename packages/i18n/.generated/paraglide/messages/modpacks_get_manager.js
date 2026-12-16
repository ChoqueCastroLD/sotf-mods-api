/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Get_ManagerInputs */

const en_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Get SotF Mods Launcher`)
};

const es_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Consigue SotF Mods Launcher`)
};

const de_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher holen`)
};

const fr_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Obtenir SotF Mods Launcher`)
};

const it_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Scarica SotF Mods Launcher`)
};

const nl_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Download SotF Mods Launcher`)
};

const pl_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pobierz SotF Mods Launcher`)
};

const pt_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Baixe o SotF Mods Launcher`)
};

const ru_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скачать SotF Mods Launcher`)
};

const sv_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hämta SotF Mods Launcher`)
};

const tr_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher'ı edin`)
};

const zh_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`获取 SotF Mods Launcher`)
};

const ja_modpacks_get_manager = /** @type {(inputs: Modpacks_Get_ManagerInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher を入手`)
};

/**
* | output |
* | --- |
* | "Get SotF Mods Launcher" |
*
* @param {Modpacks_Get_ManagerInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_get_manager = /** @type {((inputs?: Modpacks_Get_ManagerInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Get_ManagerInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_get_manager(inputs)
	if (locale === "de") return de_modpacks_get_manager(inputs)
	if (locale === "fr") return fr_modpacks_get_manager(inputs)
	if (locale === "it") return it_modpacks_get_manager(inputs)
	if (locale === "nl") return nl_modpacks_get_manager(inputs)
	if (locale === "pl") return pl_modpacks_get_manager(inputs)
	if (locale === "pt") return pt_modpacks_get_manager(inputs)
	if (locale === "ru") return ru_modpacks_get_manager(inputs)
	if (locale === "sv") return sv_modpacks_get_manager(inputs)
	if (locale === "tr") return tr_modpacks_get_manager(inputs)
	if (locale === "zh") return zh_modpacks_get_manager(inputs)
	if (locale === "ja") return ja_modpacks_get_manager(inputs)
	return en_modpacks_get_manager(inputs)
});
