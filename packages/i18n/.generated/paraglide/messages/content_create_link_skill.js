/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Link_SkillInputs */

const en_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Agent skill on GitHub`)
};

const es_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skill para agentes en GitHub`)
};

const de_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Agent-Skill auf GitHub`)
};

const fr_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skill pour agents sur GitHub`)
};

const it_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skill per agenti su GitHub`)
};

const nl_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Agent-skill op GitHub`)
};

const pl_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skill dla agentów na GitHubie`)
};

const pt_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Skill para agentes no GitHub`)
};

const ru_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Скилл для агентов на GitHub`)
};

const sv_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Agent-skill på GitHub`)
};

const tr_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub'da ajan becerisi`)
};

const zh_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHub 上的智能体技能`)
};

const ja_content_create_link_skill = /** @type {(inputs: Content_Create_Link_SkillInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`GitHubのエージェント用スキル`)
};

/**
* | output |
* | --- |
* | "Agent skill on GitHub" |
*
* @param {Content_Create_Link_SkillInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_link_skill = /** @type {((inputs?: Content_Create_Link_SkillInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Link_SkillInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_link_skill(inputs)
	if (locale === "de") return de_content_create_link_skill(inputs)
	if (locale === "fr") return fr_content_create_link_skill(inputs)
	if (locale === "it") return it_content_create_link_skill(inputs)
	if (locale === "nl") return nl_content_create_link_skill(inputs)
	if (locale === "pl") return pl_content_create_link_skill(inputs)
	if (locale === "pt") return pt_content_create_link_skill(inputs)
	if (locale === "ru") return ru_content_create_link_skill(inputs)
	if (locale === "sv") return sv_content_create_link_skill(inputs)
	if (locale === "tr") return tr_content_create_link_skill(inputs)
	if (locale === "zh") return zh_content_create_link_skill(inputs)
	if (locale === "ja") return ja_content_create_link_skill(inputs)
	return en_content_create_link_skill(inputs)
});
