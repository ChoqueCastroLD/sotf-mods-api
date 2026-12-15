/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Error_TextInputs */

const en_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Try again in a moment.`)
};

const es_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inténtalo de nuevo en un momento.`)
};

const de_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Versuche es gleich noch einmal.`)
};

const fr_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Réessayez dans un instant.`)
};

const it_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Riprova tra un momento.`)
};

const nl_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Probeer het zo meteen opnieuw.`)
};

const pl_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spróbuj ponownie za chwilę.`)
};

const pt_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tente novamente em instantes.`)
};

const ru_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Попробуйте ещё раз через минуту.`)
};

const sv_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Försök igen om en stund.`)
};

const tr_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Birazdan tekrar dene.`)
};

const zh_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`请稍后再试。`)
};

const ja_servers_error_text = /** @type {(inputs: Servers_Error_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`しばらくしてからもう一度お試しください。`)
};

/**
* | output |
* | --- |
* | "Try again in a moment." |
*
* @param {Servers_Error_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_error_text = /** @type {((inputs?: Servers_Error_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Error_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_error_text(inputs)
	if (locale === "de") return de_servers_error_text(inputs)
	if (locale === "fr") return fr_servers_error_text(inputs)
	if (locale === "it") return it_servers_error_text(inputs)
	if (locale === "nl") return nl_servers_error_text(inputs)
	if (locale === "pl") return pl_servers_error_text(inputs)
	if (locale === "pt") return pt_servers_error_text(inputs)
	if (locale === "ru") return ru_servers_error_text(inputs)
	if (locale === "sv") return sv_servers_error_text(inputs)
	if (locale === "tr") return tr_servers_error_text(inputs)
	if (locale === "zh") return zh_servers_error_text(inputs)
	if (locale === "ja") return ja_servers_error_text(inputs)
	return en_servers_error_text(inputs)
});
