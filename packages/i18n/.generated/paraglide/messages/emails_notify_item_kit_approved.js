/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ modpack: NonNullable<unknown> }} Emails_Notify_Item_Kit_ApprovedInputs */

const en_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Your modpack ${i?.modpack} is live`)
};

const es_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Tu modpack ${i?.modpack} ya está publicado`)
};

const de_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Dein Modpack ${i?.modpack} ist online`)
};

const fr_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Votre modpack ${i?.modpack} est en ligne`)
};

const it_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Il tuo modpack ${i?.modpack} è online`)
};

const nl_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Je modpack ${i?.modpack} staat online`)
};

const pl_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Twój modpack ${i?.modpack} jest już dostępny`)
};

const pt_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Seu modpack ${i?.modpack} está no ar`)
};

const ru_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ваша сборка ${i?.modpack} опубликована`)
};

const sv_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ditt modpaket ${i?.modpack} är publicerat`)
};

const tr_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.modpack} mod paketin yayında`)
};

const zh_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`你的模组包 ${i?.modpack} 已发布`)
};

const ja_emails_notify_item_kit_approved = /** @type {(inputs: Emails_Notify_Item_Kit_ApprovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`MOD パック ${i?.modpack} が公開されました`)
};

/**
* | output |
* | --- |
* | "Your modpack {modpack} is live" |
*
* @param {Emails_Notify_Item_Kit_ApprovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const emails_notify_item_kit_approved = /** @type {((inputs: Emails_Notify_Item_Kit_ApprovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Emails_Notify_Item_Kit_ApprovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_emails_notify_item_kit_approved(inputs)
	if (locale === "de") return de_emails_notify_item_kit_approved(inputs)
	if (locale === "fr") return fr_emails_notify_item_kit_approved(inputs)
	if (locale === "it") return it_emails_notify_item_kit_approved(inputs)
	if (locale === "nl") return nl_emails_notify_item_kit_approved(inputs)
	if (locale === "pl") return pl_emails_notify_item_kit_approved(inputs)
	if (locale === "pt") return pt_emails_notify_item_kit_approved(inputs)
	if (locale === "ru") return ru_emails_notify_item_kit_approved(inputs)
	if (locale === "sv") return sv_emails_notify_item_kit_approved(inputs)
	if (locale === "tr") return tr_emails_notify_item_kit_approved(inputs)
	if (locale === "zh") return zh_emails_notify_item_kit_approved(inputs)
	if (locale === "ja") return ja_emails_notify_item_kit_approved(inputs)
	return en_emails_notify_item_kit_approved(inputs)
});
