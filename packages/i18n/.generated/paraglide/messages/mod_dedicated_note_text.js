/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Mod_Dedicated_Note_TextInputs */

const en_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Put it in the server’s Mods folder, not in your own game. Players don’t install it.`)
};

const es_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Va en la carpeta Mods del servidor, no en tu juego. Los jugadores no lo instalan.`)
};

const de_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Er gehört in den Mods-Ordner des Servers, nicht in dein eigenes Spiel. Spieler installieren ihn nicht.`)
};

const fr_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Placez-le dans le dossier Mods du serveur, pas dans votre jeu. Les joueurs ne l’installent pas.`)
};

const it_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Va nella cartella Mods del server, non nel tuo gioco. I giocatori non lo installano.`)
};

const nl_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zet het in de Mods-map van de server, niet in je eigen spel. Spelers installeren het niet.`)
};

const pl_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Umieść go w folderze Mods serwera, nie we własnej grze. Gracze go nie instalują.`)
};

const pt_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Coloque na pasta Mods do servidor, não no seu jogo. Os jogadores não instalam.`)
};

const ru_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Поместите его в папку Mods сервера, а не в свою игру. Игроки его не устанавливают.`)
};

const sv_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Lägg den i serverns Mods-mapp, inte i ditt eget spel. Spelare installerar den inte.`)
};

const tr_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kendi oyununa değil, sunucunun Mods klasörüne koy. Oyuncular kurmaz.`)
};

const zh_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`请放入服务器的 Mods 文件夹，而不是你自己的游戏。玩家无需安装。`)
};

const ja_mod_dedicated_note_text = /** @type {(inputs: Mod_Dedicated_Note_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`自分のゲームではなく、サーバーの Mods フォルダーに入れます。プレイヤーは不要です。`)
};

/**
* | output |
* | --- |
* | "Put it in the server’s Mods folder, not in your own game. Players don’t install it." |
*
* @param {Mod_Dedicated_Note_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_dedicated_note_text = /** @type {((inputs?: Mod_Dedicated_Note_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_Dedicated_Note_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_dedicated_note_text(inputs)
	if (locale === "de") return de_mod_dedicated_note_text(inputs)
	if (locale === "fr") return fr_mod_dedicated_note_text(inputs)
	if (locale === "it") return it_mod_dedicated_note_text(inputs)
	if (locale === "nl") return nl_mod_dedicated_note_text(inputs)
	if (locale === "pl") return pl_mod_dedicated_note_text(inputs)
	if (locale === "pt") return pt_mod_dedicated_note_text(inputs)
	if (locale === "ru") return ru_mod_dedicated_note_text(inputs)
	if (locale === "sv") return sv_mod_dedicated_note_text(inputs)
	if (locale === "tr") return tr_mod_dedicated_note_text(inputs)
	if (locale === "zh") return zh_mod_dedicated_note_text(inputs)
	if (locale === "ja") return ja_mod_dedicated_note_text(inputs)
	return en_mod_dedicated_note_text(inputs)
});
