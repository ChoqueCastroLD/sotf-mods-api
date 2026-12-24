/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Modpacks_Review_DescriptionInputs */

const en_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks are published as soon as members create them. Take one down if it breaks the rules.`)
};

const es_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Los modpacks se publican en cuanto un miembro los crea. Retira los que incumplan las normas.`)
};

const de_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks werden veröffentlicht, sobald Mitglieder sie erstellen. Nimm eines herunter, wenn es gegen die Regeln verstößt.`)
};

const fr_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les modpacks sont publiés dès que les membres les créent. Retirez ceux qui enfreignent les règles.`)
};

const it_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I modpack vengono pubblicati appena i membri li creano. Rimuovi quelli che violano le regole.`)
};

const nl_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacks worden gepubliceerd zodra leden ze maken. Haal een modpack offline als het de regels overtreedt.`)
};

const pl_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpacki są publikowane, gdy tylko członkowie je utworzą. Wycofaj te, które łamią zasady.`)
};

const pt_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Os modpacks são publicados assim que os membros os criam. Retire os que violarem as regras.`)
};

const ru_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Модпаки публикуются сразу после создания. Снимайте с публикации те, что нарушают правила.`)
};

const sv_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modpaket publiceras så fort medlemmar skapar dem. Ta ner de som bryter mot reglerna.`)
};

const tr_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mod paketleri, üyeler oluşturur oluşturmaz yayınlanır. Kuralları ihlal edenleri kaldır.`)
};

const zh_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`成员创建整合包后会立即发布。请下架违反规则的整合包。`)
};

const ja_modpacks_review_description = /** @type {(inputs: Modpacks_Review_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Modパックは作成されるとすぐに公開されます。ルールに違反するものは取り下げてください。`)
};

/**
* | output |
* | --- |
* | "Modpacks are published as soon as members create them. Take one down if it breaks the rules." |
*
* @param {Modpacks_Review_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const modpacks_review_description = /** @type {((inputs?: Modpacks_Review_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Modpacks_Review_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_modpacks_review_description(inputs)
	if (locale === "de") return de_modpacks_review_description(inputs)
	if (locale === "fr") return fr_modpacks_review_description(inputs)
	if (locale === "it") return it_modpacks_review_description(inputs)
	if (locale === "nl") return nl_modpacks_review_description(inputs)
	if (locale === "pl") return pl_modpacks_review_description(inputs)
	if (locale === "pt") return pt_modpacks_review_description(inputs)
	if (locale === "ru") return ru_modpacks_review_description(inputs)
	if (locale === "sv") return sv_modpacks_review_description(inputs)
	if (locale === "tr") return tr_modpacks_review_description(inputs)
	if (locale === "zh") return zh_modpacks_review_description(inputs)
	if (locale === "ja") return ja_modpacks_review_description(inputs)
	return en_modpacks_review_description(inputs)
});
