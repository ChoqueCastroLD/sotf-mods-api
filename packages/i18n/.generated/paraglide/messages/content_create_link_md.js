/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Content_Create_Link_MdInputs */

const en_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guide as Markdown`)
};

const es_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guía en Markdown`)
};

const de_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Anleitung als Markdown`)
};

const fr_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guide en Markdown`)
};

const it_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guida in Markdown`)
};

const nl_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gids als Markdown`)
};

const pl_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Poradnik w Markdown`)
};

const pt_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guia em Markdown`)
};

const ru_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Руководство в Markdown`)
};

const sv_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Guiden som Markdown`)
};

const tr_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markdown rehber`)
};

const zh_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markdown 版指南`)
};

const ja_content_create_link_md = /** @type {(inputs: Content_Create_Link_MdInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Markdown版ガイド`)
};

/**
* | output |
* | --- |
* | "Guide as Markdown" |
*
* @param {Content_Create_Link_MdInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const content_create_link_md = /** @type {((inputs?: Content_Create_Link_MdInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Content_Create_Link_MdInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_content_create_link_md(inputs)
	if (locale === "de") return de_content_create_link_md(inputs)
	if (locale === "fr") return fr_content_create_link_md(inputs)
	if (locale === "it") return it_content_create_link_md(inputs)
	if (locale === "nl") return nl_content_create_link_md(inputs)
	if (locale === "pl") return pl_content_create_link_md(inputs)
	if (locale === "pt") return pt_content_create_link_md(inputs)
	if (locale === "ru") return ru_content_create_link_md(inputs)
	if (locale === "sv") return sv_content_create_link_md(inputs)
	if (locale === "tr") return tr_content_create_link_md(inputs)
	if (locale === "zh") return zh_content_create_link_md(inputs)
	if (locale === "ja") return ja_content_create_link_md(inputs)
	return en_content_create_link_md(inputs)
});
