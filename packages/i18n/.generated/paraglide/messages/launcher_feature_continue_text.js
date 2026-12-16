/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Continue_TextInputs */

const en_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Your last save loads in the background while you look at the menu, so Continue starts almost at once.`)
};

const es_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Tu última partida se carga en segundo plano mientras miras el menú, así que Continue empieza casi al instante.`)
};

const de_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Dein letzter Spielstand lädt im Hintergrund, während du dir das Menü ansiehst. So startet Continue fast sofort.`)
};

const fr_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Votre dernière sauvegarde se charge en arrière-plan pendant que vous regardez le menu, si bien que Continue démarre presque immédiatement.`)
};

const it_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Il tuo ultimo salvataggio si carica in background mentre guardi il menu, così Continue parte quasi subito.`)
};

const nl_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Je laatste save laadt op de achtergrond terwijl je naar het menu kijkt, zodat Continue bijna meteen start.`)
};

const pl_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Twój ostatni zapis wczytuje się w tle, gdy przeglądasz menu, więc Continue rusza niemal od razu.`)
};

const pt_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Seu último save carrega em segundo plano enquanto você olha o menu, então o Continue começa quase na hora.`)
};

const ru_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Последнее сохранение загружается в фоне, пока вы смотрите меню, поэтому Continue запускается почти сразу.`)
};

const sv_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Din senaste sparfil laddas i bakgrunden medan du tittar på menyn, så Continue startar nästan direkt.`)
};

const tr_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sen menüye bakarken son kaydın arka planda yüklenir, böylece Continue neredeyse hemen başlar.`)
};

const zh_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`你浏览菜单时，最近的存档会在后台加载，所以 Continue 几乎立即开始。`)
};

const ja_launcher_feature_continue_text = /** @type {(inputs: Launcher_Feature_Continue_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`メニューを見ている間に最後のセーブデータをバックグラウンドで読み込むので、Continue がほぼすぐに始まります。`)
};

/**
* | output |
* | --- |
* | "Your last save loads in the background while you look at the menu, so Continue starts almost at once." |
*
* @param {Launcher_Feature_Continue_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_continue_text = /** @type {((inputs?: Launcher_Feature_Continue_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Continue_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_continue_text(inputs)
	if (locale === "de") return de_launcher_feature_continue_text(inputs)
	if (locale === "fr") return fr_launcher_feature_continue_text(inputs)
	if (locale === "it") return it_launcher_feature_continue_text(inputs)
	if (locale === "nl") return nl_launcher_feature_continue_text(inputs)
	if (locale === "pl") return pl_launcher_feature_continue_text(inputs)
	if (locale === "pt") return pt_launcher_feature_continue_text(inputs)
	if (locale === "ru") return ru_launcher_feature_continue_text(inputs)
	if (locale === "sv") return sv_launcher_feature_continue_text(inputs)
	if (locale === "tr") return tr_launcher_feature_continue_text(inputs)
	if (locale === "zh") return zh_launcher_feature_continue_text(inputs)
	if (locale === "ja") return ja_launcher_feature_continue_text(inputs)
	return en_launcher_feature_continue_text(inputs)
});
