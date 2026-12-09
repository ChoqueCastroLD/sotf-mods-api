/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Ui_Domain_Badge_Beta_HintInputs */

const en_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Works, but the author says it is not polished yet`)
};

const es_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funciona, pero el autor indica que aún no está pulido`)
};

const de_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funktioniert, ist laut Autor aber noch nicht ausgereift`)
};

const fr_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fonctionne, mais l’auteur indique qu’il n’est pas encore peaufiné`)
};

const it_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funziona, ma secondo l’autore non è ancora rifinita`)
};

const nl_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Werkt, maar is volgens de maker nog niet af`)
};

const pl_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Działa, ale według autora nie jest jeszcze dopracowany`)
};

const pt_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Funciona, mas o autor diz que ainda não está polido`)
};

const ru_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Работает, но, по словам автора, ещё не доведён до ума`)
};

const sv_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Fungerar, men enligt skaparen är den inte färdigputsad än`)
};

const tr_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Çalışıyor ama yapımcısına göre henüz cilalanmadı`)
};

const zh_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`可以使用，但作者表示尚未完善`)
};

const ja_ui_domain_badge_beta_hint = /** @type {(inputs: Ui_Domain_Badge_Beta_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`動作しますが、作者によるとまだ仕上がっていません`)
};

/**
* | output |
* | --- |
* | "Works, but the author says it is not polished yet" |
*
* @param {Ui_Domain_Badge_Beta_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ui_domain_badge_beta_hint = /** @type {((inputs?: Ui_Domain_Badge_Beta_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ui_Domain_Badge_Beta_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ui_domain_badge_beta_hint(inputs)
	if (locale === "de") return de_ui_domain_badge_beta_hint(inputs)
	if (locale === "fr") return fr_ui_domain_badge_beta_hint(inputs)
	if (locale === "it") return it_ui_domain_badge_beta_hint(inputs)
	if (locale === "nl") return nl_ui_domain_badge_beta_hint(inputs)
	if (locale === "pl") return pl_ui_domain_badge_beta_hint(inputs)
	if (locale === "pt") return pt_ui_domain_badge_beta_hint(inputs)
	if (locale === "ru") return ru_ui_domain_badge_beta_hint(inputs)
	if (locale === "sv") return sv_ui_domain_badge_beta_hint(inputs)
	if (locale === "tr") return tr_ui_domain_badge_beta_hint(inputs)
	if (locale === "zh") return zh_ui_domain_badge_beta_hint(inputs)
	if (locale === "ja") return ja_ui_domain_badge_beta_hint(inputs)
	return en_ui_domain_badge_beta_hint(inputs)
});
