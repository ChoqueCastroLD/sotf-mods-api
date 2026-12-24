/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Upload_Multiplayer_Dedicated_Only_HintInputs */

const en_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`It goes on the dedicated server only. Neither players nor a hosted game use it.`)
};

const es_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Va solo en el servidor dedicado. No lo usan ni los jugadores ni una partida alojada.`)
};

const de_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Kommt nur auf den dedizierten Server. Weder Spieler noch ein gehostetes Spiel nutzen ihn.`)
};

const fr_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Il va uniquement sur le serveur dédié. Ni les joueurs ni une partie hébergée ne l’utilisent.`)
};

const it_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Va solo sul server dedicato. Non serve ai giocatori né a una partita ospitata.`)
};

const nl_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Hoort alleen op de dedicated server. Spelers en een gehost spel gebruiken het niet.`)
};

const pl_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Trafia tylko na serwer dedykowany. Nie używają go gracze ani hostowana gra.`)
};

const pt_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Vai só no servidor dedicado. Nem os jogadores nem uma partida hospedada o usam.`)
};

const ru_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ставится только на выделенный сервер. Ни игрокам, ни хосту в своей игре он не нужен.`)
};

const sv_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ligger bara på den dedikerade servern. Varken spelare eller ett värdat spel använder den.`)
};

const tr_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Yalnızca adanmış sunucuya kurulur. Oyuncular da oyunu kuran kişi de kullanmaz.`)
};

const zh_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`只安装在专用服务器上，玩家和房主开的游戏都用不到。`)
};

const ja_upload_multiplayer_dedicated_only_hint = /** @type {(inputs: Upload_Multiplayer_Dedicated_Only_HintInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`専用サーバーにだけ入れます。プレイヤーも、ホストしたゲームも使いません。`)
};

/**
* | output |
* | --- |
* | "It goes on the dedicated server only. Neither players nor a hosted game use it." |
*
* @param {Upload_Multiplayer_Dedicated_Only_HintInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const upload_multiplayer_dedicated_only_hint = /** @type {((inputs?: Upload_Multiplayer_Dedicated_Only_HintInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Upload_Multiplayer_Dedicated_Only_HintInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "de") return de_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "fr") return fr_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "it") return it_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "nl") return nl_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "pl") return pl_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "pt") return pt_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "ru") return ru_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "sv") return sv_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "tr") return tr_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "zh") return zh_upload_multiplayer_dedicated_only_hint(inputs)
	if (locale === "ja") return ja_upload_multiplayer_dedicated_only_hint(inputs)
	return en_upload_multiplayer_dedicated_only_hint(inputs)
});
