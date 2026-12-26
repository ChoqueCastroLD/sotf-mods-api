/* eslint-disable */
import * as registry from '../registry.js'
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Ranger_Bulk_Approve_RiskyInputs */

const en_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("en", i?.count, {});
	const count__number = registry.number("en", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} of them has warnings from the automated checks.`);
	return /** @type {LocalizedString} */ (`${count__number} of them have warnings from the automated checks.`)
	
};

const es_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("es", i?.count, {});
	const count__number = registry.number("es", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} tiene avisos de las comprobaciones automáticas.`);
	return /** @type {LocalizedString} */ (`${count__number} tienen avisos de las comprobaciones automáticas.`)
	
};

const de_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("de", i?.count, {});
	const count__number = registry.number("de", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} davon hat Warnungen der automatischen Prüfungen.`);
	return /** @type {LocalizedString} */ (`${count__number} davon haben Warnungen der automatischen Prüfungen.`)
	
};

const fr_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("fr", i?.count, {});
	const count__number = registry.number("fr", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} a des avertissements des vérifications automatiques.`);
	return /** @type {LocalizedString} */ (`${count__number} ont des avertissements des vérifications automatiques.`)
	
};

const it_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("it", i?.count, {});
	const count__number = registry.number("it", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} ha avvisi dei controlli automatici.`);
	return /** @type {LocalizedString} */ (`${count__number} hanno avvisi dei controlli automatici.`)
	
};

const nl_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("nl", i?.count, {});
	const count__number = registry.number("nl", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} heeft waarschuwingen van de automatische controles.`);
	return /** @type {LocalizedString} */ (`${count__number} hebben waarschuwingen van de automatische controles.`)
	
};

const pl_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("pl", i?.count, {});
	const count__number = registry.number("pl", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} z nich ma ostrzeżenia automatycznych kontroli.`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`${count__number} z nich mają ostrzeżenia automatycznych kontroli.`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`${count__number} z nich ma ostrzeżenia automatycznych kontroli.`);
	return /** @type {LocalizedString} */ (`${count__number} z nich ma ostrzeżenia automatycznych kontroli.`)
	
};

const pt_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("pt", i?.count, {});
	const count__number = registry.number("pt", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} tem avisos das verificações automáticas.`);
	return /** @type {LocalizedString} */ (`${count__number} têm avisos das verificações automáticas.`)
	
};

const ru_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("ru", i?.count, {});
	const count__number = registry.number("ru", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} из них имеет предупреждения автоматических проверок.`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`${count__number} из них имеют предупреждения автоматических проверок.`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`${count__number} из них имеют предупреждения автоматических проверок.`);
	return /** @type {LocalizedString} */ (`${count__number} из них имеют предупреждения автоматических проверок.`)
	
};

const sv_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("sv", i?.count, {});
	const count__number = registry.number("sv", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} har varningar från de automatiska kontrollerna.`);
	return /** @type {LocalizedString} */ (`${count__number} har varningar från de automatiska kontrollerna.`)
	
};

const tr_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("tr", i?.count, {});
	const count__number = registry.number("tr", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} öğede otomatik denetim uyarısı var.`);
	return /** @type {LocalizedString} */ (`${count__number} öğede otomatik denetim uyarısı var.`)
	
};

const zh_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {
	const count__plural = registry.plural("zh", i?.count, {});
	const count__number = registry.number("zh", i?.count, {});return /** @type {LocalizedString} */ (`其中 ${count__number} 项有自动检查警告。`)
};

const ja_ranger_bulk_approve_risky = /** @type {(inputs: Ranger_Bulk_Approve_RiskyInputs) => LocalizedString} */ (i) => {
	const count__plural = registry.plural("ja", i?.count, {});
	const count__number = registry.number("ja", i?.count, {});return /** @type {LocalizedString} */ (`うち ${count__number} 件に自動チェックの警告があります。`)
};

/**
* | count__plural | output |
* | --- | --- |
* | "one" | "{count__number} of them has warnings from the automated checks." |
* | * | "{count__number} of them have warnings from the automated checks." |
*
* @param {Ranger_Bulk_Approve_RiskyInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const ranger_bulk_approve_risky = /** @type {((inputs: Ranger_Bulk_Approve_RiskyInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Ranger_Bulk_Approve_RiskyInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_ranger_bulk_approve_risky(inputs)
	if (locale === "de") return de_ranger_bulk_approve_risky(inputs)
	if (locale === "fr") return fr_ranger_bulk_approve_risky(inputs)
	if (locale === "it") return it_ranger_bulk_approve_risky(inputs)
	if (locale === "nl") return nl_ranger_bulk_approve_risky(inputs)
	if (locale === "pl") return pl_ranger_bulk_approve_risky(inputs)
	if (locale === "pt") return pt_ranger_bulk_approve_risky(inputs)
	if (locale === "ru") return ru_ranger_bulk_approve_risky(inputs)
	if (locale === "sv") return sv_ranger_bulk_approve_risky(inputs)
	if (locale === "tr") return tr_ranger_bulk_approve_risky(inputs)
	if (locale === "zh") return zh_ranger_bulk_approve_risky(inputs)
	if (locale === "ja") return ja_ranger_bulk_approve_risky(inputs)
	return en_ranger_bulk_approve_risky(inputs)
});
