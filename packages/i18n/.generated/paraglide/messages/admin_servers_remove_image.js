/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_Remove_ImageInputs */

const en_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remove picture`)
};

const es_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Eliminar imagen`)
};

const de_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Bild entfernen`)
};

const fr_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Supprimer l’image`)
};

const it_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Rimuovi immagine`)
};

const nl_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Afbeelding verwijderen`)
};

const pl_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Usuń obraz`)
};

const pt_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Remover imagem`)
};

const ru_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Удалить изображение`)
};

const sv_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ta bort bild`)
};

const tr_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Görseli kaldır`)
};

const zh_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`移除图片`)
};

const ja_admin_servers_remove_image = /** @type {(inputs: Admin_Servers_Remove_ImageInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`画像を削除`)
};

/**
* | output |
* | --- |
* | "Remove picture" |
*
* @param {Admin_Servers_Remove_ImageInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_remove_image = /** @type {((inputs?: Admin_Servers_Remove_ImageInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Remove_ImageInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_remove_image(inputs)
	if (locale === "de") return de_admin_servers_remove_image(inputs)
	if (locale === "fr") return fr_admin_servers_remove_image(inputs)
	if (locale === "it") return it_admin_servers_remove_image(inputs)
	if (locale === "nl") return nl_admin_servers_remove_image(inputs)
	if (locale === "pl") return pl_admin_servers_remove_image(inputs)
	if (locale === "pt") return pt_admin_servers_remove_image(inputs)
	if (locale === "ru") return ru_admin_servers_remove_image(inputs)
	if (locale === "sv") return sv_admin_servers_remove_image(inputs)
	if (locale === "tr") return tr_admin_servers_remove_image(inputs)
	if (locale === "zh") return zh_admin_servers_remove_image(inputs)
	if (locale === "ja") return ja_admin_servers_remove_image(inputs)
	return en_admin_servers_remove_image(inputs)
});
