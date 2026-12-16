/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Updates_TitleInputs */

const en_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Updates itself`)
};

const es_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Se actualiza solo`)
};

const de_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aktualisiert sich selbst`)
};

const fr_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mises à jour automatiques`)
};

const it_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Si aggiorna da solo`)
};

const nl_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Werkt zichzelf bij`)
};

const pl_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sam się aktualizuje`)
};

const pt_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Atualiza sozinho`)
};

const ru_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Обновляется сам`)
};

const sv_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uppdaterar sig själv`)
};

const tr_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kendini günceller`)
};

const zh_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`自动更新`)
};

const ja_launcher_feature_updates_title = /** @type {(inputs: Launcher_Feature_Updates_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`自動アップデート`)
};

/**
* | output |
* | --- |
* | "Updates itself" |
*
* @param {Launcher_Feature_Updates_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_updates_title = /** @type {((inputs?: Launcher_Feature_Updates_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Updates_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_updates_title(inputs)
	if (locale === "de") return de_launcher_feature_updates_title(inputs)
	if (locale === "fr") return fr_launcher_feature_updates_title(inputs)
	if (locale === "it") return it_launcher_feature_updates_title(inputs)
	if (locale === "nl") return nl_launcher_feature_updates_title(inputs)
	if (locale === "pl") return pl_launcher_feature_updates_title(inputs)
	if (locale === "pt") return pt_launcher_feature_updates_title(inputs)
	if (locale === "ru") return ru_launcher_feature_updates_title(inputs)
	if (locale === "sv") return sv_launcher_feature_updates_title(inputs)
	if (locale === "tr") return tr_launcher_feature_updates_title(inputs)
	if (locale === "zh") return zh_launcher_feature_updates_title(inputs)
	if (locale === "ja") return ja_launcher_feature_updates_title(inputs)
	return en_launcher_feature_updates_title(inputs)
});
