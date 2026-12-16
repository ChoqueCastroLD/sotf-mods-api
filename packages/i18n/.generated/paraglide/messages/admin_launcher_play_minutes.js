/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ median: NonNullable<unknown>, avg: NonNullable<unknown> }} Admin_Launcher_Play_MinutesInputs */

const en_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Median game ${i?.median} min, average ${i?.avg} min`)
};

const es_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Partida mediana ${i?.median} min, media ${i?.avg} min`)
};

const de_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Median pro Spiel ${i?.median} min, Durchschnitt ${i?.avg} min`)
};

const fr_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Partie médiane ${i?.median} min, moyenne ${i?.avg} min`)
};

const it_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Partita mediana ${i?.median} min, media ${i?.avg} min`)
};

const nl_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mediaan ${i?.median} min per spel, gemiddeld ${i?.avg} min`)
};

const pl_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Mediana gry ${i?.median} min, średnia ${i?.avg} min`)
};

const pt_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Partida mediana ${i?.median} min, média ${i?.avg} min`)
};

const ru_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Медианная игра ${i?.median} мин, в среднем ${i?.avg} мин`)
};

const sv_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Median ${i?.median} min per spelomgång, snitt ${i?.avg} min`)
};

const tr_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`Ortanca oyun ${i?.median} min, ortalama ${i?.avg} min`)
};

const zh_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`单局中位数 ${i?.median} min，平均 ${i?.avg} min`)
};

const ja_admin_launcher_play_minutes = /** @type {(inputs: Admin_Launcher_Play_MinutesInputs) => LocalizedString} */ (i) => {
	return /** @type {LocalizedString} */ (`1 プレイの中央値 ${i?.median} min、平均 ${i?.avg} min`)
};

/**
* | output |
* | --- |
* | "Median game {median} min, average {avg} min" |
*
* @param {Admin_Launcher_Play_MinutesInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_launcher_play_minutes = /** @type {((inputs: Admin_Launcher_Play_MinutesInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Launcher_Play_MinutesInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_launcher_play_minutes(inputs)
	if (locale === "de") return de_admin_launcher_play_minutes(inputs)
	if (locale === "fr") return fr_admin_launcher_play_minutes(inputs)
	if (locale === "it") return it_admin_launcher_play_minutes(inputs)
	if (locale === "nl") return nl_admin_launcher_play_minutes(inputs)
	if (locale === "pl") return pl_admin_launcher_play_minutes(inputs)
	if (locale === "pt") return pt_admin_launcher_play_minutes(inputs)
	if (locale === "ru") return ru_admin_launcher_play_minutes(inputs)
	if (locale === "sv") return sv_admin_launcher_play_minutes(inputs)
	if (locale === "tr") return tr_admin_launcher_play_minutes(inputs)
	if (locale === "zh") return zh_admin_launcher_play_minutes(inputs)
	if (locale === "ja") return ja_admin_launcher_play_minutes(inputs)
	return en_admin_launcher_play_minutes(inputs)
});
