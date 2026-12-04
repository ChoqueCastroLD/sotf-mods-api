/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_TextInputs */

const en_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Questions, complaints or ideas about SOTF Mods? Hub of the Forest is our official Discord, and the people who run the site read it.`)
};

const es_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Tienes dudas, quejas o ideas sobre SOTF Mods? Hub of the Forest es nuestro Discord oficial y quienes llevan el sitio lo leen.`)
};

const de_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fragen, Beschwerden oder Ideen zu SOTF Mods? Hub of the Forest ist unser offizieller Discord, und die Leute hinter der Seite lesen dort mit.`)
};

const fr_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Des questions, des plaintes ou des idées sur SOTF Mods ? Hub of the Forest est notre Discord officiel, et l’équipe du site le lit.`)
};

const it_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Domande, reclami o idee su SOTF Mods? Hub of the Forest è il nostro Discord ufficiale e chi gestisce il sito lo legge.`)
};

const nl_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vragen, klachten of ideeën over SOTF Mods? Hub of the Forest is onze officiële Discord, en de mensen achter de site lezen mee.`)
};

const pl_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Masz pytania, skargi lub pomysły dotyczące SOTF Mods? Hub of the Forest to nasz oficjalny Discord, który czytają osoby prowadzące stronę.`)
};

const pt_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dúvidas, reclamações ou ideias sobre o SOTF Mods? Hub of the Forest é o nosso Discord oficial, e quem cuida do site lê tudo por lá.`)
};

const ru_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Есть вопросы, жалобы или идеи по SOTF Mods? Hub of the Forest это наш официальный Discord, и его читают те, кто ведёт сайт.`)
};

const sv_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Frågor, klagomål eller idéer om SOTF Mods? Hub of the Forest är vår officiella Discord, och de som driver sidan läser där.`)
};

const tr_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SOTF Mods hakkında sorun, şikâyetin ya da fikrin mi var? Hub of the Forest resmî Discord sunucumuz ve siteyi yönetenler orayı okuyor.`)
};

const zh_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`对 SOTF Mods 有疑问、意见或想法？Hub of the Forest 是我们的官方 Discord，网站的维护者都会看。`)
};

const ja_shell_invite_text = /** @type {(inputs: Shell_Invite_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SOTF Mods への質問、苦情、アイデアはありますか？ Hub of the Forest は公式 Discord で、サイトの運営者が読んでいます。`)
};

/**
* | output |
* | --- |
* | "Questions, complaints or ideas about SOTF Mods? Hub of the Forest is our official Discord, and the people who run the site read it." |
*
* @param {Shell_Invite_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_text = /** @type {((inputs?: Shell_Invite_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_text(inputs)
	if (locale === "de") return de_shell_invite_text(inputs)
	if (locale === "fr") return fr_shell_invite_text(inputs)
	if (locale === "it") return it_shell_invite_text(inputs)
	if (locale === "nl") return nl_shell_invite_text(inputs)
	if (locale === "pl") return pl_shell_invite_text(inputs)
	if (locale === "pt") return pt_shell_invite_text(inputs)
	if (locale === "ru") return ru_shell_invite_text(inputs)
	if (locale === "sv") return sv_shell_invite_text(inputs)
	if (locale === "tr") return tr_shell_invite_text(inputs)
	if (locale === "zh") return zh_shell_invite_text(inputs)
	if (locale === "ja") return ja_shell_invite_text(inputs)
	return en_shell_invite_text(inputs)
});
