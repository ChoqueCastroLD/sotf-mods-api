/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Vote_VerifyInputs */

const en_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verify your email to vote`)
};

const es_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verifica tu correo para votar`)
};

const de_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bestätige deine E-Mail-Adresse, um abzustimmen`)
};

const fr_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vérifiez votre e-mail pour voter`)
};

const it_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verifica la tua email per votare`)
};

const nl_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bevestig je e-mailadres om te stemmen`)
};

const pl_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Potwierdź e-mail, aby głosować`)
};

const pt_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Verifique seu e-mail para votar`)
};

const ru_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Подтвердите почту, чтобы голосовать`)
};

const sv_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bekräfta din e-post för att rösta`)
};

const tr_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oy vermek için e-postanı doğrula`)
};

const zh_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`验证邮箱后即可投票`)
};

const ja_servers_vote_verify = /** @type {(inputs: Servers_Vote_VerifyInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`投票するにはメールアドレスを確認してください`)
};

/**
* | output |
* | --- |
* | "Verify your email to vote" |
*
* @param {Servers_Vote_VerifyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_vote_verify = /** @type {((inputs?: Servers_Vote_VerifyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Vote_VerifyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_vote_verify(inputs)
	if (locale === "de") return de_servers_vote_verify(inputs)
	if (locale === "fr") return fr_servers_vote_verify(inputs)
	if (locale === "it") return it_servers_vote_verify(inputs)
	if (locale === "nl") return nl_servers_vote_verify(inputs)
	if (locale === "pl") return pl_servers_vote_verify(inputs)
	if (locale === "pt") return pt_servers_vote_verify(inputs)
	if (locale === "ru") return ru_servers_vote_verify(inputs)
	if (locale === "sv") return sv_servers_vote_verify(inputs)
	if (locale === "tr") return tr_servers_vote_verify(inputs)
	if (locale === "zh") return zh_servers_vote_verify(inputs)
	if (locale === "ja") return ja_servers_vote_verify(inputs)
	return en_servers_vote_verify(inputs)
});
