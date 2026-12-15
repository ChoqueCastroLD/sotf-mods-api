/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ name: NonNullable<unknown> }} Admin_Servers_Image_RemovedInputs */

const en_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Picture of ${i?.name} removed`)
};

const es_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Imagen de ${i?.name} eliminada`)
};

const de_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Bild von ${i?.name} entfernt`)
};

const fr_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Image de ${i?.name} supprimée`)
};

const it_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Immagine di ${i?.name} rimossa`)
};

const nl_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Afbeelding van ${i?.name} verwijderd`)
};

const pl_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Usunięto obraz serwera ${i?.name}`)
};

const pt_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Imagem de ${i?.name} removida`)
};

const ru_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name}: изображение удалено`)
};

const sv_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Bilden för ${i?.name} har tagits bort`)
};

const tr_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} için görsel kaldırıldı`)
};

const zh_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`已移除 ${i?.name} 的图片`)
};

const ja_admin_servers_image_removed = /** @type {(inputs: Admin_Servers_Image_RemovedInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.name} の画像を削除しました`)
};

/**
* | output |
* | --- |
* | "Picture of {name} removed" |
*
* @param {Admin_Servers_Image_RemovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_image_removed = /** @type {((inputs: Admin_Servers_Image_RemovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_Image_RemovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_image_removed(inputs)
	if (locale === "de") return de_admin_servers_image_removed(inputs)
	if (locale === "fr") return fr_admin_servers_image_removed(inputs)
	if (locale === "it") return it_admin_servers_image_removed(inputs)
	if (locale === "nl") return nl_admin_servers_image_removed(inputs)
	if (locale === "pl") return pl_admin_servers_image_removed(inputs)
	if (locale === "pt") return pt_admin_servers_image_removed(inputs)
	if (locale === "ru") return ru_admin_servers_image_removed(inputs)
	if (locale === "sv") return sv_admin_servers_image_removed(inputs)
	if (locale === "tr") return tr_admin_servers_image_removed(inputs)
	if (locale === "zh") return zh_admin_servers_image_removed(inputs)
	if (locale === "ja") return ja_admin_servers_image_removed(inputs)
	return en_admin_servers_image_removed(inputs)
});
