/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Pending_HintInputs */

const en_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A moderator took this modpack off the site. Only you can see it.`)
};

const es_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un moderador retiró este modpack del sitio. Solo tú puedes verlo.`)
};

const de_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Moderator hat dieses Modpack von der Website genommen. Nur du kannst es sehen.`)
};

const fr_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un modérateur a retiré ce modpack du site. Vous seul pouvez le voir.`)
};

const it_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un moderatore ha rimosso questo modpack dal sito. Solo tu puoi vederlo.`)
};

const nl_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een moderator heeft dit modpack van de site gehaald. Alleen jij kunt het zien.`)
};

const pl_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Moderator usunął ten modpack ze strony. Tylko ty go widzisz.`)
};

const pt_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um moderador retirou este modpack do site. Só você pode vê-lo.`)
};

const ru_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модератор убрал этот модпак с сайта. Его видите только вы.`)
};

const sv_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En moderator har tagit bort modpaketet från webbplatsen. Bara du kan se det.`)
};

const tr_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bir moderatör bu mod paketini siteden kaldırdı. Yalnızca sen görebilirsin.`)
};

const zh_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`版主已将此整合包从网站下架，只有你能看到它。`)
};

const ja_modpacks_pending_hint = /** @type {(inputs: Modpacks_Pending_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`モデレーターがこの Modパックをサイトから取り下げました。表示できるのはあなただけです。`)
};

/**
* | output |
* | --- |
* | "A moderator took this modpack off the site. Only you can see it." |
*
* @param {Modpacks_Pending_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_pending_hint = /** @type {((inputs?: Modpacks_Pending_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Pending_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_pending_hint(inputs)
	if (locale === "de") return de_modpacks_pending_hint(inputs)
	if (locale === "fr") return fr_modpacks_pending_hint(inputs)
	if (locale === "it") return it_modpacks_pending_hint(inputs)
	if (locale === "nl") return nl_modpacks_pending_hint(inputs)
	if (locale === "pl") return pl_modpacks_pending_hint(inputs)
	if (locale === "pt") return pt_modpacks_pending_hint(inputs)
	if (locale === "ru") return ru_modpacks_pending_hint(inputs)
	if (locale === "sv") return sv_modpacks_pending_hint(inputs)
	if (locale === "tr") return tr_modpacks_pending_hint(inputs)
	if (locale === "zh") return zh_modpacks_pending_hint(inputs)
	if (locale === "ja") return ja_modpacks_pending_hint(inputs)
	return en_modpacks_pending_hint(inputs)
});
