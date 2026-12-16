/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Cost_AInputs */

const en_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No. It is free and open source under the LGPL-2.1, like RedLoader.`)
};

const es_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No. Es gratuito y de código abierto bajo la LGPL-2.1, como RedLoader.`)
};

const de_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nein. Er ist kostenlos und Open Source unter der LGPL-2.1, wie RedLoader.`)
};

const fr_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Non. Il est gratuit et open source sous licence LGPL-2.1, comme RedLoader.`)
};

const it_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`No. È gratuito e open source con licenza LGPL-2.1, come RedLoader.`)
};

const nl_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nee. Hij is gratis en open source onder de LGPL-2.1, net als RedLoader.`)
};

const pl_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nie. Jest darmowy i ma otwarty kod na licencji LGPL-2.1, tak jak RedLoader.`)
};

const pt_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Não. É gratuito e de código aberto sob a LGPL-2.1, como o RedLoader.`)
};

const ru_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Нет. Он бесплатный и с открытым исходным кодом под лицензией LGPL-2.1, как и RedLoader.`)
};

const sv_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nej. Den är gratis och har öppen källkod under LGPL-2.1, precis som RedLoader.`)
};

const tr_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hayır. RedLoader gibi LGPL-2.1 lisansıyla ücretsiz ve açık kaynaklıdır.`)
};

const zh_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`不需要。它和 RedLoader 一样免费，并以 LGPL-2.1 协议开源。`)
};

const ja_launcher_faq_cost_a = /** @type {(inputs: Launcher_Faq_Cost_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`いいえ。RedLoader と同じく LGPL-2.1 の無料オープンソースです。`)
};

/**
* | output |
* | --- |
* | "No. It is free and open source under the LGPL-2.1, like RedLoader." |
*
* @param {Launcher_Faq_Cost_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_cost_a = /** @type {((inputs?: Launcher_Faq_Cost_AInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Cost_AInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_cost_a(inputs)
	if (locale === "de") return de_launcher_faq_cost_a(inputs)
	if (locale === "fr") return fr_launcher_faq_cost_a(inputs)
	if (locale === "it") return it_launcher_faq_cost_a(inputs)
	if (locale === "nl") return nl_launcher_faq_cost_a(inputs)
	if (locale === "pl") return pl_launcher_faq_cost_a(inputs)
	if (locale === "pt") return pt_launcher_faq_cost_a(inputs)
	if (locale === "ru") return ru_launcher_faq_cost_a(inputs)
	if (locale === "sv") return sv_launcher_faq_cost_a(inputs)
	if (locale === "tr") return tr_launcher_faq_cost_a(inputs)
	if (locale === "zh") return zh_launcher_faq_cost_a(inputs)
	if (locale === "ja") return ja_launcher_faq_cost_a(inputs)
	return en_launcher_faq_cost_a(inputs)
});
