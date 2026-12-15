/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_PasswordInputs */

const en_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Password`)
};

const es_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Contraseña`)
};

const de_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Passwort`)
};

const fr_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mot de passe`)
};

const it_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Password`)
};

const nl_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wachtwoord`)
};

const pl_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hasło`)
};

const pt_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senha`)
};

const ru_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пароль`)
};

const sv_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lösenord`)
};

const tr_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şifre`)
};

const zh_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`密码`)
};

const ja_servers_password = /** @type {(inputs: Servers_PasswordInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`パスワード`)
};

/**
* | output |
* | --- |
* | "Password" |
*
* @param {Servers_PasswordInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_password = /** @type {((inputs?: Servers_PasswordInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_PasswordInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_password(inputs)
	if (locale === "de") return de_servers_password(inputs)
	if (locale === "fr") return fr_servers_password(inputs)
	if (locale === "it") return it_servers_password(inputs)
	if (locale === "nl") return nl_servers_password(inputs)
	if (locale === "pl") return pl_servers_password(inputs)
	if (locale === "pt") return pt_servers_password(inputs)
	if (locale === "ru") return ru_servers_password(inputs)
	if (locale === "sv") return sv_servers_password(inputs)
	if (locale === "tr") return tr_servers_password(inputs)
	if (locale === "zh") return zh_servers_password(inputs)
	if (locale === "ja") return ja_servers_password(inputs)
	return en_servers_password(inputs)
});
