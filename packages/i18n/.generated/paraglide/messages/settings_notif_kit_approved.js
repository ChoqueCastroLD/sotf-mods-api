/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Settings_Notif_Kit_ApprovedInputs */

const en_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack approved`)
};

const es_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack aprobado`)
};

const de_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack freigegeben`)
};

const fr_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack approuvé`)
};

const it_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack approvato`)
};

const nl_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack goedgekeurd`)
};

const pl_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack zatwierdzony`)
};

const pt_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpack aprovado`)
};

const ru_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сборка одобрена`)
};

const sv_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpaket godkänt`)
};

const tr_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod paketi onaylandı`)
};

const zh_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`模组包已通过审核`)
};

const ja_settings_notif_kit_approved = /** @type {(inputs: Settings_Notif_Kit_ApprovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MOD パックの承認`)
};

/**
* | output |
* | --- |
* | "Modpack approved" |
*
* @param {Settings_Notif_Kit_ApprovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const settings_notif_kit_approved = /** @type {((inputs?: Settings_Notif_Kit_ApprovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Notif_Kit_ApprovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_settings_notif_kit_approved(inputs)
	if (locale === "de") return de_settings_notif_kit_approved(inputs)
	if (locale === "fr") return fr_settings_notif_kit_approved(inputs)
	if (locale === "it") return it_settings_notif_kit_approved(inputs)
	if (locale === "nl") return nl_settings_notif_kit_approved(inputs)
	if (locale === "pl") return pl_settings_notif_kit_approved(inputs)
	if (locale === "pt") return pt_settings_notif_kit_approved(inputs)
	if (locale === "ru") return ru_settings_notif_kit_approved(inputs)
	if (locale === "sv") return sv_settings_notif_kit_approved(inputs)
	if (locale === "tr") return tr_settings_notif_kit_approved(inputs)
	if (locale === "zh") return zh_settings_notif_kit_approved(inputs)
	if (locale === "ja") return ja_settings_notif_kit_approved(inputs)
	return en_settings_notif_kit_approved(inputs)
});
