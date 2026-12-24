/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Review_FailedInputs */

const en_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Couldn't update the modpack`)
};

const es_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No se pudo actualizar el modpack`)
};

const de_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Das Modpack konnte nicht aktualisiert werden`)
};

const fr_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossible de mettre à jour le modpack`)
};

const it_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Impossibile aggiornare il modpack`)
};

const nl_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Het modpack kon niet worden bijgewerkt`)
};

const pl_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie udało się zaktualizować modpacka`)
};

const pt_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não foi possível atualizar o modpack`)
};

const ru_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не удалось обновить модпак`)
};

const sv_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpaketet kunde inte uppdateras`)
};

const tr_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod paketi güncellenemedi`)
};

const zh_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`无法更新整合包`)
};

const ja_modpacks_review_failed = /** @type {(inputs: Modpacks_Review_FailedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modパックを更新できませんでした`)
};

/**
* | output |
* | --- |
* | "Couldn't update the modpack" |
*
* @param {Modpacks_Review_FailedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_review_failed = /** @type {((inputs?: Modpacks_Review_FailedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Review_FailedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_review_failed(inputs)
	if (locale === "de") return de_modpacks_review_failed(inputs)
	if (locale === "fr") return fr_modpacks_review_failed(inputs)
	if (locale === "it") return it_modpacks_review_failed(inputs)
	if (locale === "nl") return nl_modpacks_review_failed(inputs)
	if (locale === "pl") return pl_modpacks_review_failed(inputs)
	if (locale === "pt") return pt_modpacks_review_failed(inputs)
	if (locale === "ru") return ru_modpacks_review_failed(inputs)
	if (locale === "sv") return sv_modpacks_review_failed(inputs)
	if (locale === "tr") return tr_modpacks_review_failed(inputs)
	if (locale === "zh") return zh_modpacks_review_failed(inputs)
	if (locale === "ja") return ja_modpacks_review_failed(inputs)
	return en_modpacks_review_failed(inputs)
});
