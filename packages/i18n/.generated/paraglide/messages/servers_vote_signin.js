/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_Vote_SigninInputs */

const en_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sign in to vote`)
};

const es_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inicia sesión para votar`)
};

const de_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Melde dich an, um abzustimmen`)
};

const fr_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Connectez-vous pour voter`)
};

const it_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Accedi per votare`)
};

const nl_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Log in om te stemmen`)
};

const pl_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zaloguj się, aby głosować`)
};

const pt_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entre na sua conta para votar`)
};

const ru_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Войдите, чтобы голосовать`)
};

const sv_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Logga in för att rösta`)
};

const tr_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oy vermek için giriş yap`)
};

const zh_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`登录后即可投票`)
};

const ja_servers_vote_signin = /** @type {(inputs: Servers_Vote_SigninInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`投票するにはサインインしてください`)
};

/**
* | output |
* | --- |
* | "Sign in to vote" |
*
* @param {Servers_Vote_SigninInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_vote_signin = /** @type {((inputs?: Servers_Vote_SigninInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_Vote_SigninInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_vote_signin(inputs)
	if (locale === "de") return de_servers_vote_signin(inputs)
	if (locale === "fr") return fr_servers_vote_signin(inputs)
	if (locale === "it") return it_servers_vote_signin(inputs)
	if (locale === "nl") return nl_servers_vote_signin(inputs)
	if (locale === "pl") return pl_servers_vote_signin(inputs)
	if (locale === "pt") return pt_servers_vote_signin(inputs)
	if (locale === "ru") return ru_servers_vote_signin(inputs)
	if (locale === "sv") return sv_servers_vote_signin(inputs)
	if (locale === "tr") return tr_servers_vote_signin(inputs)
	if (locale === "zh") return zh_servers_vote_signin(inputs)
	if (locale === "ja") return ja_servers_vote_signin(inputs)
	return en_servers_vote_signin(inputs)
});
