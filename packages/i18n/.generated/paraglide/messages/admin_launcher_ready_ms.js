/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ value: NonNullable<unknown> }} Admin_Launcher_Ready_MsInputs */

const en_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menu ready in ${i?.value} ms (median)`)
};

const es_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menú listo en ${i?.value} ms (mediana)`)
};

const de_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menü bereit in ${i?.value} ms (Median)`)
};

const fr_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menu prêt en ${i?.value} ms (médiane)`)
};

const it_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menu pronto in ${i?.value} ms (mediana)`)
};

const nl_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menu klaar in ${i?.value} ms (mediaan)`)
};

const pl_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menu gotowe po ${i?.value} ms (mediana)`)
};

const pt_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menu pronto em ${i?.value} ms (mediana)`)
};

const ru_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Меню готово за ${i?.value} мс (медиана)`)
};

const sv_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menyn redo på ${i?.value} ms (median)`)
};

const tr_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Menü ${i?.value} ms içinde hazır (ortanca)`)
};

const zh_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`菜单在 ${i?.value} ms 内就绪（中位数）`)
};

const ja_admin_launcher_ready_ms = /** @type {(inputs: Admin_Launcher_Ready_MsInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`メニュー表示まで ${i?.value} ms（中央値）`)
};

/**
* | output |
* | --- |
* | "Menu ready in {value} ms (median)" |
*
* @param {Admin_Launcher_Ready_MsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_ready_ms = /** @type {((inputs: Admin_Launcher_Ready_MsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Ready_MsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_ready_ms(inputs)
	if (locale === "de") return de_admin_launcher_ready_ms(inputs)
	if (locale === "fr") return fr_admin_launcher_ready_ms(inputs)
	if (locale === "it") return it_admin_launcher_ready_ms(inputs)
	if (locale === "nl") return nl_admin_launcher_ready_ms(inputs)
	if (locale === "pl") return pl_admin_launcher_ready_ms(inputs)
	if (locale === "pt") return pt_admin_launcher_ready_ms(inputs)
	if (locale === "ru") return ru_admin_launcher_ready_ms(inputs)
	if (locale === "sv") return sv_admin_launcher_ready_ms(inputs)
	if (locale === "tr") return tr_admin_launcher_ready_ms(inputs)
	if (locale === "zh") return zh_admin_launcher_ready_ms(inputs)
	if (locale === "ja") return ja_admin_launcher_ready_ms(inputs)
	return en_admin_launcher_ready_ms(inputs)
});
