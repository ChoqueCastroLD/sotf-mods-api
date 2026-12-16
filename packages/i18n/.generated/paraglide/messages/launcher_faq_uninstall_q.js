/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Uninstall_QInputs */

const en_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`How do I uninstall it?`)
};

const es_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`¿Cómo lo desinstalo?`)
};

const de_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Wie deinstalliere ich ihn?`)
};

const fr_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Comment le désinstaller ?`)
};

const it_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Come lo disinstallo?`)
};

const nl_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hoe verwijder ik hem?`)
};

const pl_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jak go odinstalować?`)
};

const pt_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Como desinstalo?`)
};

const ru_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Как его удалить?`)
};

const sv_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hur avinstallerar jag den?`)
};

const tr_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nasıl kaldırırım?`)
};

const zh_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`如何卸载？`)
};

const ja_launcher_faq_uninstall_q = /** @type {(inputs: Launcher_Faq_Uninstall_QInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`アンインストールするには？`)
};

/**
* | output |
* | --- |
* | "How do I uninstall it?" |
*
* @param {Launcher_Faq_Uninstall_QInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_uninstall_q = /** @type {((inputs?: Launcher_Faq_Uninstall_QInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Uninstall_QInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_uninstall_q(inputs)
	if (locale === "de") return de_launcher_faq_uninstall_q(inputs)
	if (locale === "fr") return fr_launcher_faq_uninstall_q(inputs)
	if (locale === "it") return it_launcher_faq_uninstall_q(inputs)
	if (locale === "nl") return nl_launcher_faq_uninstall_q(inputs)
	if (locale === "pl") return pl_launcher_faq_uninstall_q(inputs)
	if (locale === "pt") return pt_launcher_faq_uninstall_q(inputs)
	if (locale === "ru") return ru_launcher_faq_uninstall_q(inputs)
	if (locale === "sv") return sv_launcher_faq_uninstall_q(inputs)
	if (locale === "tr") return tr_launcher_faq_uninstall_q(inputs)
	if (locale === "zh") return zh_launcher_faq_uninstall_q(inputs)
	if (locale === "ja") return ja_launcher_faq_uninstall_q(inputs)
	return en_launcher_faq_uninstall_q(inputs)
});
