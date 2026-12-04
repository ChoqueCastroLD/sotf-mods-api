/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_ComplaintsInputs */

const en_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tell us when something on the site is wrong`)
};

const es_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avísanos cuando algo del sitio no funcione bien`)
};

const de_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sag uns, wenn auf der Seite etwas nicht stimmt`)
};

const fr_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Signalez-nous ce qui ne va pas sur le site`)
};

const it_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Segnalaci quando qualcosa nel sito non va`)
};

const nl_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laat het weten als er iets mis is met de site`)
};

const pl_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Daj znać, gdy coś na stronie nie działa`)
};

const pt_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Avise quando algo no site estiver errado`)
};

const ru_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Сообщите, если на сайте что-то не так`)
};

const sv_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Säg till när något på sidan inte fungerar`)
};

const tr_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sitede bir şey yanlış olduğunda bize haber ver`)
};

const zh_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`网站出了问题时告诉我们`)
};

const ja_shell_invite_complaints = /** @type {(inputs: Shell_Invite_ComplaintsInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`サイトの不具合を知らせてください`)
};

/**
* | output |
* | --- |
* | "Tell us when something on the site is wrong" |
*
* @param {Shell_Invite_ComplaintsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_complaints = /** @type {((inputs?: Shell_Invite_ComplaintsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_ComplaintsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_complaints(inputs)
	if (locale === "de") return de_shell_invite_complaints(inputs)
	if (locale === "fr") return fr_shell_invite_complaints(inputs)
	if (locale === "it") return it_shell_invite_complaints(inputs)
	if (locale === "nl") return nl_shell_invite_complaints(inputs)
	if (locale === "pl") return pl_shell_invite_complaints(inputs)
	if (locale === "pt") return pt_shell_invite_complaints(inputs)
	if (locale === "ru") return ru_shell_invite_complaints(inputs)
	if (locale === "sv") return sv_shell_invite_complaints(inputs)
	if (locale === "tr") return tr_shell_invite_complaints(inputs)
	if (locale === "zh") return zh_shell_invite_complaints(inputs)
	if (locale === "ja") return ja_shell_invite_complaints(inputs)
	return en_shell_invite_complaints(inputs)
});
