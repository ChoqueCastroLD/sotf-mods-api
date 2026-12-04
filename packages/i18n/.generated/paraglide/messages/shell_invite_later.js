/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_LaterInputs */

const en_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Not now`)
};

const es_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ahora no`)
};

const de_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nicht jetzt`)
};

const fr_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Plus tard`)
};

const it_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non ora`)
};

const nl_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Niet nu`)
};

const pl_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie teraz`)
};

const pt_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Agora não`)
};

const ru_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Не сейчас`)
};

const sv_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Inte nu`)
};

const tr_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Şimdi değil`)
};

const zh_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`以后再说`)
};

const ja_shell_invite_later = /** @type {(inputs: Shell_Invite_LaterInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`今はしない`)
};

/**
* | output |
* | --- |
* | "Not now" |
*
* @param {Shell_Invite_LaterInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_later = /** @type {((inputs?: Shell_Invite_LaterInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_LaterInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_later(inputs)
	if (locale === "de") return de_shell_invite_later(inputs)
	if (locale === "fr") return fr_shell_invite_later(inputs)
	if (locale === "it") return it_shell_invite_later(inputs)
	if (locale === "nl") return nl_shell_invite_later(inputs)
	if (locale === "pl") return pl_shell_invite_later(inputs)
	if (locale === "pt") return pt_shell_invite_later(inputs)
	if (locale === "ru") return ru_shell_invite_later(inputs)
	if (locale === "sv") return sv_shell_invite_later(inputs)
	if (locale === "tr") return tr_shell_invite_later(inputs)
	if (locale === "zh") return zh_shell_invite_later(inputs)
	if (locale === "ja") return ja_shell_invite_later(inputs)
	return en_shell_invite_later(inputs)
});
