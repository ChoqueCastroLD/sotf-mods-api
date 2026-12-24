/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Mod_Health_HintInputs */

const en_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Players who used the latest version in the last 14 days, without an error from this mod`)
};

const es_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jugadores que usaron la última versión en los últimos 14 días, sin errores de este mod`)
};

const de_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spieler, die in den letzten 14 Tagen die neueste Version ohne Fehler dieses Mods genutzt haben`)
};

const fr_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Joueurs ayant utilisé la dernière version ces 14 derniers jours, sans erreur de ce mod`)
};

const it_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Giocatori che hanno usato l’ultima versione negli ultimi 14 giorni, senza errori di questa mod`)
};

const nl_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelers die de laatste versie in de afgelopen 14 dagen gebruikten, zonder fout van deze mod`)
};

const pl_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gracze, którzy używali najnowszej wersji w ciągu ostatnich 14 dni, bez błędu tego moda`)
};

const pt_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Jogadores que usaram a última versão nos últimos 14 dias, sem erro deste mod`)
};

const ru_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игроки, у которых последняя версия работала 14 дней без ошибок этого мода`)
};

const sv_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelare som använt den senaste versionen de senaste 14 dagarna utan fel från modden`)
};

const tr_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Son 14 günde en son sürümü bu moddan hata almadan kullanan oyuncular`)
};

const zh_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`最近 14 天使用最新版本且未因该模组报错的玩家`)
};

const ja_mod_health_hint = /** @type {(inputs: Mod_Health_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`過去 14 日間に最新版を使い、この MOD のエラーが出なかったプレイヤー`)
};

/**
* | output |
* | --- |
* | "Players who used the latest version in the last 14 days, without an error from this mod" |
*
* @param {Mod_Health_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_health_hint = /** @type {((inputs?: Mod_Health_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Health_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_health_hint(inputs)
	if (locale === "de") return de_mod_health_hint(inputs)
	if (locale === "fr") return fr_mod_health_hint(inputs)
	if (locale === "it") return it_mod_health_hint(inputs)
	if (locale === "nl") return nl_mod_health_hint(inputs)
	if (locale === "pl") return pl_mod_health_hint(inputs)
	if (locale === "pt") return pt_mod_health_hint(inputs)
	if (locale === "ru") return ru_mod_health_hint(inputs)
	if (locale === "sv") return sv_mod_health_hint(inputs)
	if (locale === "tr") return tr_mod_health_hint(inputs)
	if (locale === "zh") return zh_mod_health_hint(inputs)
	if (locale === "ja") return ja_mod_health_hint(inputs)
	return en_mod_health_hint(inputs)
});
