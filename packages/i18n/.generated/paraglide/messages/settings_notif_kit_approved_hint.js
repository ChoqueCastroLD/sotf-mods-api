/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Settings_Notif_Kit_Approved_HintInputs */

const en_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A moderator published your modpack.`)
};

const es_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un moderador publicó tu modpack.`)
};

const de_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Moderator hat dein Modpack veröffentlicht.`)
};

const fr_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un modérateur a publié votre modpack.`)
};

const it_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un moderatore ha pubblicato il tuo modpack.`)
};

const nl_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een moderator heeft je modpack gepubliceerd.`)
};

const pl_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moderator opublikował twój modpack.`)
};

const pt_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um moderador publicou seu modpack.`)
};

const ru_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модератор опубликовал вашу сборку.`)
};

const sv_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En moderator publicerade ditt modpaket.`)
};

const tr_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir moderatör mod paketini yayımladı.`)
};

const zh_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`管理员已发布你的模组包。`)
};

const ja_settings_notif_kit_approved_hint = /** @type {(inputs: Settings_Notif_Kit_Approved_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`モデレーターがあなたの MOD パックを公開しました。`)
};

/**
* | output |
* | --- |
* | "A moderator published your modpack." |
*
* @param {Settings_Notif_Kit_Approved_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const settings_notif_kit_approved_hint = /** @type {((inputs?: Settings_Notif_Kit_Approved_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Settings_Notif_Kit_Approved_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_settings_notif_kit_approved_hint(inputs)
	if (locale === "de") return de_settings_notif_kit_approved_hint(inputs)
	if (locale === "fr") return fr_settings_notif_kit_approved_hint(inputs)
	if (locale === "it") return it_settings_notif_kit_approved_hint(inputs)
	if (locale === "nl") return nl_settings_notif_kit_approved_hint(inputs)
	if (locale === "pl") return pl_settings_notif_kit_approved_hint(inputs)
	if (locale === "pt") return pt_settings_notif_kit_approved_hint(inputs)
	if (locale === "ru") return ru_settings_notif_kit_approved_hint(inputs)
	if (locale === "sv") return sv_settings_notif_kit_approved_hint(inputs)
	if (locale === "tr") return tr_settings_notif_kit_approved_hint(inputs)
	if (locale === "zh") return zh_settings_notif_kit_approved_hint(inputs)
	if (locale === "ja") return ja_settings_notif_kit_approved_hint(inputs)
	return en_settings_notif_kit_approved_hint(inputs)
});
