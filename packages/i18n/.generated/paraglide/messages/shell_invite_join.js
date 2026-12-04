/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_JoinInputs */

const en_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Join the Discord`)
};

const es_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Unirme al Discord`)
};

const de_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Discord beitreten`)
};

const fr_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rejoindre le Discord`)
};

const it_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entra nel Discord`)
};

const nl_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Discord joinen`)
};

const pl_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dołącz do Discorda`)
};

const pt_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Entrar no Discord`)
};

const ru_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Присоединиться к Discord`)
};

const sv_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gå med i Discord`)
};

const tr_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Discord’a katıl`)
};

const zh_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`加入 Discord`)
};

const ja_shell_invite_join = /** @type {(inputs: Shell_Invite_JoinInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Discord に参加`)
};

/**
* | output |
* | --- |
* | "Join the Discord" |
*
* @param {Shell_Invite_JoinInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_join = /** @type {((inputs?: Shell_Invite_JoinInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_JoinInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_join(inputs)
	if (locale === "de") return de_shell_invite_join(inputs)
	if (locale === "fr") return fr_shell_invite_join(inputs)
	if (locale === "it") return it_shell_invite_join(inputs)
	if (locale === "nl") return nl_shell_invite_join(inputs)
	if (locale === "pl") return pl_shell_invite_join(inputs)
	if (locale === "pt") return pt_shell_invite_join(inputs)
	if (locale === "ru") return ru_shell_invite_join(inputs)
	if (locale === "sv") return sv_shell_invite_join(inputs)
	if (locale === "tr") return tr_shell_invite_join(inputs)
	if (locale === "zh") return zh_shell_invite_join(inputs)
	if (locale === "ja") return ja_shell_invite_join(inputs)
	return en_shell_invite_join(inputs)
});
