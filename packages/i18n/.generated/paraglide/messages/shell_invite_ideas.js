/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Shell_Invite_IdeasInputs */

const en_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Suggest what we should build next`)
};

const es_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Propón lo que deberíamos hacer después`)
};

const de_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Schlag vor, was wir als Nächstes bauen sollen`)
};

const fr_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Proposez ce que nous devrions faire ensuite`)
};

const it_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Proponi cosa dovremmo realizzare dopo`)
};

const nl_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Stel voor wat we hierna moeten bouwen`)
};

const pl_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zaproponuj, co powinniśmy zrobić dalej`)
};

const pt_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sugira o que devemos fazer a seguir`)
};

const ru_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Предложите, что нам сделать дальше`)
};

const sv_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Föreslå vad vi ska bygga härnäst`)
};

const tr_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sırada ne yapmamız gerektiğini öner`)
};

const zh_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`建议我们接下来做什么`)
};

const ja_shell_invite_ideas = /** @type {(inputs: Shell_Invite_IdeasInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`次に作ってほしいものを提案してください`)
};

/**
* | output |
* | --- |
* | "Suggest what we should build next" |
*
* @param {Shell_Invite_IdeasInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const shell_invite_ideas = /** @type {((inputs?: Shell_Invite_IdeasInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Shell_Invite_IdeasInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_shell_invite_ideas(inputs)
	if (locale === "de") return de_shell_invite_ideas(inputs)
	if (locale === "fr") return fr_shell_invite_ideas(inputs)
	if (locale === "it") return it_shell_invite_ideas(inputs)
	if (locale === "nl") return nl_shell_invite_ideas(inputs)
	if (locale === "pl") return pl_shell_invite_ideas(inputs)
	if (locale === "pt") return pt_shell_invite_ideas(inputs)
	if (locale === "ru") return ru_shell_invite_ideas(inputs)
	if (locale === "sv") return sv_shell_invite_ideas(inputs)
	if (locale === "tr") return tr_shell_invite_ideas(inputs)
	if (locale === "zh") return zh_shell_invite_ideas(inputs)
	if (locale === "ja") return ja_shell_invite_ideas(inputs)
	return en_shell_invite_ideas(inputs)
});
