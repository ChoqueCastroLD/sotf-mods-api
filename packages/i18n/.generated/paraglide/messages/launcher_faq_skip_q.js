/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Skip_QInputs */

const en_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Can I skip the launcher menu?`)
};

const es_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Puedo saltarme el menú del launcher?`)
};

const de_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kann ich das Launcher-Menü überspringen?`)
};

const fr_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Puis-je passer le menu du launcher ?`)
};

const it_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Posso saltare il menu del launcher?`)
};

const nl_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan ik het launchermenu overslaan?`)
};

const pl_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Czy mogę pominąć menu launchera?`)
};

const pt_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Posso pular o menu do launcher?`)
};

const ru_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Можно пропустить меню лаунчера?`)
};

const sv_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kan jag hoppa över launcherns meny?`)
};

const tr_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Başlatıcı menüsünü atlayabilir miyim?`)
};

const zh_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`可以跳过启动器菜单吗？`)
};

const ja_launcher_faq_skip_q = /** @type {(inputs: Launcher_Faq_Skip_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`ランチャーのメニューを飛ばせますか？`)
};

/**
* | output |
* | --- |
* | "Can I skip the launcher menu?" |
*
* @param {Launcher_Faq_Skip_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_skip_q = /** @type {((inputs?: Launcher_Faq_Skip_QInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Skip_QInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_skip_q(inputs)
	if (locale === "de") return de_launcher_faq_skip_q(inputs)
	if (locale === "fr") return fr_launcher_faq_skip_q(inputs)
	if (locale === "it") return it_launcher_faq_skip_q(inputs)
	if (locale === "nl") return nl_launcher_faq_skip_q(inputs)
	if (locale === "pl") return pl_launcher_faq_skip_q(inputs)
	if (locale === "pt") return pt_launcher_faq_skip_q(inputs)
	if (locale === "ru") return ru_launcher_faq_skip_q(inputs)
	if (locale === "sv") return sv_launcher_faq_skip_q(inputs)
	if (locale === "tr") return tr_launcher_faq_skip_q(inputs)
	if (locale === "zh") return zh_launcher_faq_skip_q(inputs)
	if (locale === "ja") return ja_launcher_faq_skip_q(inputs)
	return en_launcher_faq_skip_q(inputs)
});
