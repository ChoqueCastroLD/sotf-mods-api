/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ranger_Flag_Api_RemovedInputs */

const en_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uses a removed API`)
};

const es_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usa una API eliminada`)
};

const de_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nutzt eine entfernte API`)
};

const fr_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utilise une API supprimée`)
};

const it_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usa un’API rimossa`)
};

const nl_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gebruikt een verwijderde API`)
};

const pl_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Używa usuniętego API`)
};

const pt_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usa uma API removida`)
};

const ru_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использует удалённый API`)
};

const sv_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Använder ett borttaget API`)
};

const tr_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kaldırılmış bir API kullanıyor`)
};

const zh_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`使用了已移除的 API`)
};

const ja_ranger_flag_api_removed = /** @type {(inputs: Ranger_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`削除された API を使用`)
};

/**
* | output |
* | --- |
* | "Uses a removed API" |
*
* @param {Ranger_Flag_Api_RemovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_flag_api_removed = /** @type {((inputs?: Ranger_Flag_Api_RemovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Flag_Api_RemovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_flag_api_removed(inputs)
	if (locale === "de") return de_ranger_flag_api_removed(inputs)
	if (locale === "fr") return fr_ranger_flag_api_removed(inputs)
	if (locale === "it") return it_ranger_flag_api_removed(inputs)
	if (locale === "nl") return nl_ranger_flag_api_removed(inputs)
	if (locale === "pl") return pl_ranger_flag_api_removed(inputs)
	if (locale === "pt") return pt_ranger_flag_api_removed(inputs)
	if (locale === "ru") return ru_ranger_flag_api_removed(inputs)
	if (locale === "sv") return sv_ranger_flag_api_removed(inputs)
	if (locale === "tr") return tr_ranger_flag_api_removed(inputs)
	if (locale === "zh") return zh_ranger_flag_api_removed(inputs)
	if (locale === "ja") return ja_ranger_flag_api_removed(inputs)
	return en_ranger_flag_api_removed(inputs)
});
