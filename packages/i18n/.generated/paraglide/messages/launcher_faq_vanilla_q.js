/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Vanilla_QInputs */

const en_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Can I play without mods?`)
};

const es_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Puedo jugar sin mods?`)
};

const de_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kann ich ohne Mods spielen?`)
};

const fr_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Puis-je jouer sans mods ?`)
};

const it_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Posso giocare senza mod?`)
};

const nl_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan ik zonder mods spelen?`)
};

const pl_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Czy mogę grać bez modów?`)
};

const pt_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Posso jogar sem mods?`)
};

const ru_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Можно играть без модов?`)
};

const sv_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan jag spela utan moddar?`)
};

const tr_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modsuz oynayabilir miyim?`)
};

const zh_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`可以不用模组玩吗？`)
};

const ja_launcher_faq_vanilla_q = /** @type {(inputs: Launcher_Faq_Vanilla_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`MOD なしで遊べますか？`)
};

/**
* | output |
* | --- |
* | "Can I play without mods?" |
*
* @param {Launcher_Faq_Vanilla_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_vanilla_q = /** @type {((inputs?: Launcher_Faq_Vanilla_QInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Vanilla_QInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_vanilla_q(inputs)
	if (locale === "de") return de_launcher_faq_vanilla_q(inputs)
	if (locale === "fr") return fr_launcher_faq_vanilla_q(inputs)
	if (locale === "it") return it_launcher_faq_vanilla_q(inputs)
	if (locale === "nl") return nl_launcher_faq_vanilla_q(inputs)
	if (locale === "pl") return pl_launcher_faq_vanilla_q(inputs)
	if (locale === "pt") return pt_launcher_faq_vanilla_q(inputs)
	if (locale === "ru") return ru_launcher_faq_vanilla_q(inputs)
	if (locale === "sv") return sv_launcher_faq_vanilla_q(inputs)
	if (locale === "tr") return tr_launcher_faq_vanilla_q(inputs)
	if (locale === "zh") return zh_launcher_faq_vanilla_q(inputs)
	if (locale === "ja") return ja_launcher_faq_vanilla_q(inputs)
	return en_launcher_faq_vanilla_q(inputs)
});
