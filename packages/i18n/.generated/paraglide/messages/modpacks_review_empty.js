/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Review_EmptyInputs */

const en_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No modpack is taken down.`)
};

const es_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No hay modpacks retirados.`)
};

const de_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kein Modpack ist entfernt.`)
};

const fr_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Aucun modpack n’est retiré.`)
};

const it_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nessun modpack rimosso.`)
};

const nl_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Er zijn geen modpacks offline gehaald.`)
};

const pl_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Żaden modpack nie jest wycofany.`)
};

const pt_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nenhum modpack retirado.`)
};

const ru_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Снятых модпаков нет.`)
};

const sv_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inga modpaket är borttagna.`)
};

const tr_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kaldırılan mod paketi yok.`)
};

const zh_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`没有已下架的整合包。`)
};

const ja_modpacks_review_empty = /** @type {(inputs: Modpacks_Review_EmptyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`公開停止中の Modパックはありません。`)
};

/**
* | output |
* | --- |
* | "No modpack is taken down." |
*
* @param {Modpacks_Review_EmptyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_review_empty = /** @type {((inputs?: Modpacks_Review_EmptyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Review_EmptyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_review_empty(inputs)
	if (locale === "de") return de_modpacks_review_empty(inputs)
	if (locale === "fr") return fr_modpacks_review_empty(inputs)
	if (locale === "it") return it_modpacks_review_empty(inputs)
	if (locale === "nl") return nl_modpacks_review_empty(inputs)
	if (locale === "pl") return pl_modpacks_review_empty(inputs)
	if (locale === "pt") return pt_modpacks_review_empty(inputs)
	if (locale === "ru") return ru_modpacks_review_empty(inputs)
	if (locale === "sv") return sv_modpacks_review_empty(inputs)
	if (locale === "tr") return tr_modpacks_review_empty(inputs)
	if (locale === "zh") return zh_modpacks_review_empty(inputs)
	if (locale === "ja") return ja_modpacks_review_empty(inputs)
	return en_modpacks_review_empty(inputs)
});
