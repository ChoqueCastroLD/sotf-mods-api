/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Auth_Email_Did_You_MeanInputs */

const en_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Did you mean`)
};

const es_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Quisiste decir`)
};

const de_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Meintest du`)
};

const fr_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vouliez-vous dire`)
};

const it_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Intendevi`)
};

const nl_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bedoelde je`)
};

const pl_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Czy chodziło o`)
};

const pt_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Você quis dizer`)
};

const ru_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Возможно, вы имели в виду`)
};

const sv_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Menade du`)
};

const tr_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bunu mu demek istedin:`)
};

const zh_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`你是不是想输入`)
};

const ja_auth_email_did_you_mean = /** @type {(inputs: Auth_Email_Did_You_MeanInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`もしかして：`)
};

/**
* | output |
* | --- |
* | "Did you mean" |
*
* @param {Auth_Email_Did_You_MeanInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const auth_email_did_you_mean = /** @type {((inputs?: Auth_Email_Did_You_MeanInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Auth_Email_Did_You_MeanInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_auth_email_did_you_mean(inputs)
	if (locale === "de") return de_auth_email_did_you_mean(inputs)
	if (locale === "fr") return fr_auth_email_did_you_mean(inputs)
	if (locale === "it") return it_auth_email_did_you_mean(inputs)
	if (locale === "nl") return nl_auth_email_did_you_mean(inputs)
	if (locale === "pl") return pl_auth_email_did_you_mean(inputs)
	if (locale === "pt") return pt_auth_email_did_you_mean(inputs)
	if (locale === "ru") return ru_auth_email_did_you_mean(inputs)
	if (locale === "sv") return sv_auth_email_did_you_mean(inputs)
	if (locale === "tr") return tr_auth_email_did_you_mean(inputs)
	if (locale === "zh") return zh_auth_email_did_you_mean(inputs)
	if (locale === "ja") return ja_auth_email_did_you_mean(inputs)
	return en_auth_email_did_you_mean(inputs)
});
