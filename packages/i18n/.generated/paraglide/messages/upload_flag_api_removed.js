/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Upload_Flag_Api_RemovedInputs */

const en_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`The DLL uses something the game or RedLoader no longer has, so it fails for players. Rebuild it against RedLoader 0.8.6:`)
};

const es_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`La DLL usa algo que el juego o RedLoader ya no tienen, así que falla a los jugadores. Recompílala con RedLoader 0.8.6:`)
};

const de_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Die DLL nutzt etwas, das es im Spiel oder in RedLoader nicht mehr gibt, und schlägt bei Spielern fehl. Baue sie mit RedLoader 0.8.6 neu:`)
};

const fr_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`La DLL utilise un élément que le jeu ou RedLoader n’a plus : elle échoue chez les joueurs. Recompilez-la avec RedLoader 0.8.6 :`)
};

const it_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`La DLL usa qualcosa che il gioco o RedLoader non hanno più, quindi fallisce ai giocatori. Ricompilala con RedLoader 0.8.6:`)
};

const nl_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De DLL gebruikt iets dat het spel of RedLoader niet meer heeft en werkt daardoor niet bij spelers. Bouw hem opnieuw met RedLoader 0.8.6:`)
};

const pl_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`DLL używa czegoś, czego gra lub RedLoader już nie mają, więc nie działa u graczy. Skompiluj ją ponownie z RedLoader 0.8.6:`)
};

const pt_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A DLL usa algo que o jogo ou o RedLoader não têm mais, então falha para os jogadores. Recompile com o RedLoader 0.8.6:`)
};

const ru_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`DLL использует то, чего больше нет в игре или RedLoader, поэтому у игроков она не работает. Пересоберите её с RedLoader 0.8.6:`)
};

const sv_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`DLL-filen använder något som spelet eller RedLoader inte längre har och fungerar därför inte för spelare. Bygg om den mot RedLoader 0.8.6:`)
};

const tr_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`DLL, oyunda veya RedLoader’da artık olmayan bir şey kullanıyor ve oyuncularda hata veriyor. RedLoader 0.8.6 ile yeniden derleyin:`)
};

const zh_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`该 DLL 使用了游戏或 RedLoader 已移除的内容，玩家使用时会出错。请基于 RedLoader 0.8.6 重新编译：`)
};

const ja_upload_flag_api_removed = /** @type {(inputs: Upload_Flag_Api_RemovedInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`DLL が、ゲームや RedLoader からすでに無くなったものを使っているため、プレイヤー環境で失敗します。RedLoader 0.8.6 で再ビルドしてください：`)
};

/**
* | output |
* | --- |
* | "The DLL uses something the game or RedLoader no longer has, so it fails for players. Rebuild it against RedLoader 0.8.6:" |
*
* @param {Upload_Flag_Api_RemovedInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const upload_flag_api_removed = /** @type {((inputs?: Upload_Flag_Api_RemovedInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Flag_Api_RemovedInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_upload_flag_api_removed(inputs)
	if (locale === "de") return de_upload_flag_api_removed(inputs)
	if (locale === "fr") return fr_upload_flag_api_removed(inputs)
	if (locale === "it") return it_upload_flag_api_removed(inputs)
	if (locale === "nl") return nl_upload_flag_api_removed(inputs)
	if (locale === "pl") return pl_upload_flag_api_removed(inputs)
	if (locale === "pt") return pt_upload_flag_api_removed(inputs)
	if (locale === "ru") return ru_upload_flag_api_removed(inputs)
	if (locale === "sv") return sv_upload_flag_api_removed(inputs)
	if (locale === "tr") return tr_upload_flag_api_removed(inputs)
	if (locale === "zh") return zh_upload_flag_api_removed(inputs)
	if (locale === "ja") return ja_upload_flag_api_removed(inputs)
	return en_upload_flag_api_removed(inputs)
});
