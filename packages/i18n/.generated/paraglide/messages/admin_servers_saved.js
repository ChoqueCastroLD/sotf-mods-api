/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown> }} Admin_Servers_SavedInputs */

const en_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} updated`)
};

const es_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} actualizado`)
};

const de_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} aktualisiert`)
};

const fr_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} mis à jour`)
};

const it_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} aggiornato`)
};

const nl_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} bijgewerkt`)
};

const pl_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Zaktualizowano ${i?.name}`)
};

const pt_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} atualizado`)
};

const ru_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: изменения сохранены`)
};

const sv_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} uppdaterad`)
};

const tr_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} güncellendi`)
};

const zh_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`已更新 ${i?.name}`)
};

const ja_admin_servers_saved = /** @type {(inputs: Admin_Servers_SavedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} を更新しました`)
};

/**
* | output |
* | --- |
* | "{name} updated" |
*
* @param {Admin_Servers_SavedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_saved = /** @type {((inputs: Admin_Servers_SavedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_SavedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_saved(inputs)
	if (locale === "de") return de_admin_servers_saved(inputs)
	if (locale === "fr") return fr_admin_servers_saved(inputs)
	if (locale === "it") return it_admin_servers_saved(inputs)
	if (locale === "nl") return nl_admin_servers_saved(inputs)
	if (locale === "pl") return pl_admin_servers_saved(inputs)
	if (locale === "pt") return pt_admin_servers_saved(inputs)
	if (locale === "ru") return ru_admin_servers_saved(inputs)
	if (locale === "sv") return sv_admin_servers_saved(inputs)
	if (locale === "tr") return tr_admin_servers_saved(inputs)
	if (locale === "zh") return zh_admin_servers_saved(inputs)
	if (locale === "ja") return ja_admin_servers_saved(inputs)
	return en_admin_servers_saved(inputs)
});
