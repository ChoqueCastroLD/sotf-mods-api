/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_DescriptionInputs */

const en_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher usage, errors and crash reports. Anonymous: random install ids, no IP. Kept 90 days.`)
};

const es_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uso, errores e informes de fallos de SotF Mods Launcher. Anónimo: ids de instalación aleatorios, sin IP. Se guarda 90 días.`)
};

const de_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Nutzung, Fehler und Absturzberichte des SotF Mods Launcher. Anonym: zufällige Installations-IDs, keine IP. Wird 90 Tage gespeichert.`)
};

const fr_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Utilisation, erreurs et rapports de plantage du SotF Mods Launcher. Anonyme : identifiants d’installation aléatoires, pas d’IP. Conservé 90 jours.`)
};

const it_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uso, errori e report di crash di SotF Mods Launcher. Anonimo: ID di installazione casuali, nessun IP. Conservato 90 giorni.`)
};

const nl_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gebruik, fouten en crashrapporten van SotF Mods Launcher. Anoniem: willekeurige installatie-id's, geen IP. Wordt 90 dagen bewaard.`)
};

const pl_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Użycie, błędy i raporty o awariach SotF Mods Launcher. Anonimowo: losowe identyfikatory instalacji, bez IP. Przechowywane 90 dni.`)
};

const pt_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Uso, erros e relatórios de falha do SotF Mods Launcher. Anônimo: IDs de instalação aleatórios, sem IP. Guardado por 90 dias.`)
};

const ru_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Использование, ошибки и отчёты о сбоях SotF Mods Launcher. Анонимно: случайные идентификаторы установок, без IP. Хранится 90 дней.`)
};

const sv_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Användning, fel och kraschrapporter för SotF Mods Launcher. Anonymt: slumpmässiga installations-id, ingen IP. Sparas i 90 dagar.`)
};

const tr_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher kullanımı, hataları ve çökme raporları. Anonim: rastgele kurulum kimlikleri, IP yok. 90 gün saklanır.`)
};

const zh_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher 的使用情况、错误和崩溃报告。匿名：随机安装 ID，不记录 IP。保留 90 天。`)
};

const ja_admin_launcher_description = /** @type {(inputs: Admin_Launcher_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher の利用状況、エラー、クラッシュレポート。匿名で、ランダムなインストール ID を使い、IP は保存しません。90 日間保持されます。`)
};

/**
* | output |
* | --- |
* | "SotF Mods Launcher usage, errors and crash reports. Anonymous: random install ids, no IP. Kept 90 days." |
*
* @param {Admin_Launcher_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_description = /** @type {((inputs?: Admin_Launcher_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_description(inputs)
	if (locale === "de") return de_admin_launcher_description(inputs)
	if (locale === "fr") return fr_admin_launcher_description(inputs)
	if (locale === "it") return it_admin_launcher_description(inputs)
	if (locale === "nl") return nl_admin_launcher_description(inputs)
	if (locale === "pl") return pl_admin_launcher_description(inputs)
	if (locale === "pt") return pt_admin_launcher_description(inputs)
	if (locale === "ru") return ru_admin_launcher_description(inputs)
	if (locale === "sv") return sv_admin_launcher_description(inputs)
	if (locale === "tr") return tr_admin_launcher_description(inputs)
	if (locale === "zh") return zh_admin_launcher_description(inputs)
	if (locale === "ja") return ja_admin_launcher_description(inputs)
	return en_admin_launcher_description(inputs)
});
