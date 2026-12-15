/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown> }} Servers_VoteInputs */

const en_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Upvote ${i?.name}`)
};

const es_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Votar por ${i?.name}`)
};

const de_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Für ${i?.name} stimmen`)
};

const fr_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Voter pour ${i?.name}`)
};

const it_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Vota ${i?.name}`)
};

const nl_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Stem op ${i?.name}`)
};

const pl_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zagłosuj na ${i?.name}`)
};

const pt_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Votar em ${i?.name}`)
};

const ru_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Проголосовать за ${i?.name}`)
};

const sv_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Rösta på ${i?.name}`)
};

const tr_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} için oy ver`)
};

const zh_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`为 ${i?.name} 投票`)
};

const ja_servers_vote = /** @type {(inputs: Servers_VoteInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} に投票`)
};

/**
* | output |
* | --- |
* | "Upvote {name}" |
*
* @param {Servers_VoteInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_vote = /** @type {((inputs: Servers_VoteInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_VoteInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_vote(inputs)
	if (locale === "de") return de_servers_vote(inputs)
	if (locale === "fr") return fr_servers_vote(inputs)
	if (locale === "it") return it_servers_vote(inputs)
	if (locale === "nl") return nl_servers_vote(inputs)
	if (locale === "pl") return pl_servers_vote(inputs)
	if (locale === "pt") return pt_servers_vote(inputs)
	if (locale === "ru") return ru_servers_vote(inputs)
	if (locale === "sv") return sv_servers_vote(inputs)
	if (locale === "tr") return tr_servers_vote(inputs)
	if (locale === "zh") return zh_servers_vote(inputs)
	if (locale === "ja") return ja_servers_vote(inputs)
	return en_servers_vote(inputs)
});
