/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Mods_ShowInputs */

const en_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Show mods`)
};

const es_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ver mods`)
};

const de_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods anzeigen`)
};

const fr_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Afficher les mods`)
};

const it_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mostra le mod`)
};

const nl_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mods tonen`)
};

const pl_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pokaż mody`)
};

const pt_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mostrar mods`)
};

const ru_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Показать моды`)
};

const sv_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Visa moddar`)
};

const tr_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modları göster`)
};

const zh_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`显示模组`)
};

const ja_servers_mods_show = /** @type {(inputs: Servers_Mods_ShowInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod を表示`)
};

/**
* | output |
* | --- |
* | "Show mods" |
*
* @param {Servers_Mods_ShowInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_mods_show = /** @type {((inputs?: Servers_Mods_ShowInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Mods_ShowInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_mods_show(inputs)
	if (locale === "de") return de_servers_mods_show(inputs)
	if (locale === "fr") return fr_servers_mods_show(inputs)
	if (locale === "it") return it_servers_mods_show(inputs)
	if (locale === "nl") return nl_servers_mods_show(inputs)
	if (locale === "pl") return pl_servers_mods_show(inputs)
	if (locale === "pt") return pt_servers_mods_show(inputs)
	if (locale === "ru") return ru_servers_mods_show(inputs)
	if (locale === "sv") return sv_servers_mods_show(inputs)
	if (locale === "tr") return tr_servers_mods_show(inputs)
	if (locale === "zh") return zh_servers_mods_show(inputs)
	if (locale === "ja") return ja_servers_mods_show(inputs)
	return en_servers_mods_show(inputs)
});
