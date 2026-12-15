/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Vote_RateInputs */

const en_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Too many votes. Try again in a moment.`)
};

const es_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Demasiados votos. Inténtalo de nuevo en un momento.`)
};

const de_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zu viele Stimmen. Versuche es gleich noch einmal.`)
};

const fr_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trop de votes. Réessayez dans un instant.`)
};

const it_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Troppi voti. Riprova tra un momento.`)
};

const nl_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Te veel stemmen. Probeer het zo meteen opnieuw.`)
};

const pl_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Za dużo głosów. Spróbuj ponownie za chwilę.`)
};

const pt_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Votos demais. Tente novamente em instantes.`)
};

const ru_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Слишком много голосов. Попробуйте ещё раз через минуту.`)
};

const sv_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`För många röster. Försök igen om en stund.`)
};

const tr_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çok fazla oy. Birazdan tekrar dene.`)
};

const zh_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`投票过于频繁，请稍后再试。`)
};

const ja_servers_vote_rate = /** @type {(inputs: Servers_Vote_RateInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`投票が多すぎます。しばらくしてからもう一度お試しください。`)
};

/**
* | output |
* | --- |
* | "Too many votes. Try again in a moment." |
*
* @param {Servers_Vote_RateInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_vote_rate = /** @type {((inputs?: Servers_Vote_RateInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Vote_RateInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_vote_rate(inputs)
	if (locale === "de") return de_servers_vote_rate(inputs)
	if (locale === "fr") return fr_servers_vote_rate(inputs)
	if (locale === "it") return it_servers_vote_rate(inputs)
	if (locale === "nl") return nl_servers_vote_rate(inputs)
	if (locale === "pl") return pl_servers_vote_rate(inputs)
	if (locale === "pt") return pt_servers_vote_rate(inputs)
	if (locale === "ru") return ru_servers_vote_rate(inputs)
	if (locale === "sv") return sv_servers_vote_rate(inputs)
	if (locale === "tr") return tr_servers_vote_rate(inputs)
	if (locale === "zh") return zh_servers_vote_rate(inputs)
	if (locale === "ja") return ja_servers_vote_rate(inputs)
	return en_servers_vote_rate(inputs)
});
