/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ code: NonNullable<unknown> }} Admin_Launcher_Crash_MissingInputs */

const en_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`No report with the code ${i?.code}. Reports are deleted after 90 days.`)
};

const es_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`No hay ningún informe con el código ${i?.code}. Los informes se eliminan a los 90 días.`)
};

const de_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Kein Bericht mit dem Code ${i?.code}. Berichte werden nach 90 Tagen gelöscht.`)
};

const fr_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Aucun rapport avec le code ${i?.code}. Les rapports sont supprimés après 90 jours.`)
};

const it_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nessun report con il codice ${i?.code}. I report vengono eliminati dopo 90 giorni.`)
};

const nl_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Geen rapport met de code ${i?.code}. Rapporten worden na 90 dagen verwijderd.`)
};

const pl_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Brak raportu z kodem ${i?.code}. Raporty są usuwane po 90 dniach.`)
};

const pt_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Nenhum relatório com o código ${i?.code}. Os relatórios são apagados após 90 dias.`)
};

const ru_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Нет отчёта с кодом ${i?.code}. Отчёты удаляются через 90 дней.`)
};

const sv_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ingen rapport med koden ${i?.code}. Rapporter raderas efter 90 dagar.`)
};

const tr_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`${i?.code} kodlu rapor yok. Raporlar 90 gün sonra silinir.`)
};

const zh_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`没有代码为 ${i?.code} 的报告。报告会在 90 天后删除。`)
};

const ja_admin_launcher_crash_missing = /** @type {(inputs: Admin_Launcher_Crash_MissingInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`コード ${i?.code} のレポートはありません。レポートは 90 日後に削除されます。`)
};

/**
* | output |
* | --- |
* | "No report with the code {code}. Reports are deleted after 90 days." |
*
* @param {Admin_Launcher_Crash_MissingInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_crash_missing = /** @type {((inputs: Admin_Launcher_Crash_MissingInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Crash_MissingInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_crash_missing(inputs)
	if (locale === "de") return de_admin_launcher_crash_missing(inputs)
	if (locale === "fr") return fr_admin_launcher_crash_missing(inputs)
	if (locale === "it") return it_admin_launcher_crash_missing(inputs)
	if (locale === "nl") return nl_admin_launcher_crash_missing(inputs)
	if (locale === "pl") return pl_admin_launcher_crash_missing(inputs)
	if (locale === "pt") return pt_admin_launcher_crash_missing(inputs)
	if (locale === "ru") return ru_admin_launcher_crash_missing(inputs)
	if (locale === "sv") return sv_admin_launcher_crash_missing(inputs)
	if (locale === "tr") return tr_admin_launcher_crash_missing(inputs)
	if (locale === "zh") return zh_admin_launcher_crash_missing(inputs)
	if (locale === "ja") return ja_admin_launcher_crash_missing(inputs)
	return en_admin_launcher_crash_missing(inputs)
});
