/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Launcher_Failing_DescriptionInputs */

const en_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Latest version, last 14 days: players whose report names the mod, out of those who use it. Mark it Outdated when it fails for nearly everyone.`)
};

const es_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Última versión, últimos 14 días: jugadores cuyo reporte nombra al mod, de los que lo usan. Márcalo como Desactualizado si falla a casi todos.`)
};

const de_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Neueste Version, letzte 14 Tage: Spieler, deren Bericht den Mod nennt, von allen, die ihn nutzen. Als Veraltet markieren, wenn er bei fast allen fehlschlägt.`)
};

const fr_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dernière version, 14 derniers jours : joueurs dont le rapport nomme le mod, parmi ceux qui l’utilisent. Marquez-le Obsolète s’il échoue chez presque tous.`)
};

const it_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ultima versione, ultimi 14 giorni: giocatori la cui segnalazione nomina la mod, tra chi la usa. Segnala come Obsoleta se fallisce a quasi tutti.`)
};

const nl_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Laatste versie, afgelopen 14 dagen: spelers van wie het rapport de mod noemt, van wie hem gebruikt. Markeer als Verouderd als hij bij bijna iedereen faalt.`)
};

const pl_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Najnowsza wersja, ostatnie 14 dni: gracze, których raport wymienia mod, spośród używających go. Oznacz jako Nieaktualny, gdy zawodzi u prawie wszystkich.`)
};

const pt_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Última versão, últimos 14 dias: jogadores cujo relatório cita o mod, entre os que o usam. Marque como Desatualizado se falhar para quase todos.`)
};

const ru_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последняя версия, 14 дней: игроки, чей отчёт называет мод, среди использующих его. Пометьте как «Устарел», если он не работает почти у всех.`)
};

const sv_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Senaste versionen, senaste 14 dagarna: spelare vars rapport nämner modden, av dem som använder den. Märk som Föråldrad om den fallerar för nästan alla.`)
};

const tr_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Son sürüm, son 14 gün: modu kullananlar arasında raporu modu gösteren oyuncular. Neredeyse herkeste hata veriyorsa Güncel değil olarak işaretle.`)
};

const zh_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最新版本，最近 14 天：使用者中报告提及该模组的玩家。如果几乎所有人都出错，请标记为已过时。`)
};

const ja_admin_launcher_failing_description = /** @type {(inputs: Admin_Launcher_Failing_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最新版、過去 14 日間：使用者のうちレポートに MOD 名が出たプレイヤー。ほぼ全員で失敗する場合は非対応にしてください。`)
};

/**
* | output |
* | --- |
* | "Latest version, last 14 days: players whose report names the mod, out of those who use it. Mark it Outdated when it fails for nearly everyone." |
*
* @param {Admin_Launcher_Failing_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_failing_description = /** @type {((inputs?: Admin_Launcher_Failing_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Failing_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_failing_description(inputs)
	if (locale === "de") return de_admin_launcher_failing_description(inputs)
	if (locale === "fr") return fr_admin_launcher_failing_description(inputs)
	if (locale === "it") return it_admin_launcher_failing_description(inputs)
	if (locale === "nl") return nl_admin_launcher_failing_description(inputs)
	if (locale === "pl") return pl_admin_launcher_failing_description(inputs)
	if (locale === "pt") return pt_admin_launcher_failing_description(inputs)
	if (locale === "ru") return ru_admin_launcher_failing_description(inputs)
	if (locale === "sv") return sv_admin_launcher_failing_description(inputs)
	if (locale === "tr") return tr_admin_launcher_failing_description(inputs)
	if (locale === "zh") return zh_admin_launcher_failing_description(inputs)
	if (locale === "ja") return ja_admin_launcher_failing_description(inputs)
	return en_admin_launcher_failing_description(inputs)
});
