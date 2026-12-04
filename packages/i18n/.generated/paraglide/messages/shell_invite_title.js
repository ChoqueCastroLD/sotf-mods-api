/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_TitleInputs */

const en_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Talk to us on Discord`)
};

const es_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Habla con nosotros en Discord`)
};

const de_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sprich mit uns auf Discord`)
};

const fr_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parlez-nous sur Discord`)
};

const it_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parla con noi su Discord`)
};

const nl_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Praat met ons op Discord`)
};

const pl_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Porozmawiaj z nami na Discordzie`)
};

const pt_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fale com a gente no Discord`)
};

const ru_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Пишите нам в Discord`)
};

const sv_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Prata med oss på Discord`)
};

const tr_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Discord’da bizimle konuş`)
};

const zh_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在 Discord 上和我们聊聊`)
};

const ja_shell_invite_title = /** @type {(inputs: Shell_Invite_TitleInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Discord で話しましょう`)
};

/**
* | output |
* | --- |
* | "Talk to us on Discord" |
*
* @param {Shell_Invite_TitleInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_title = /** @type {((inputs?: Shell_Invite_TitleInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_TitleInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_title(inputs)
	if (locale === "de") return de_shell_invite_title(inputs)
	if (locale === "fr") return fr_shell_invite_title(inputs)
	if (locale === "it") return it_shell_invite_title(inputs)
	if (locale === "nl") return nl_shell_invite_title(inputs)
	if (locale === "pl") return pl_shell_invite_title(inputs)
	if (locale === "pt") return pt_shell_invite_title(inputs)
	if (locale === "ru") return ru_shell_invite_title(inputs)
	if (locale === "sv") return sv_shell_invite_title(inputs)
	if (locale === "tr") return tr_shell_invite_title(inputs)
	if (locale === "zh") return zh_shell_invite_title(inputs)
	if (locale === "ja") return ja_shell_invite_title(inputs)
	return en_shell_invite_title(inputs)
});
