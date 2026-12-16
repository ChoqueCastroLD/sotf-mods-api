/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Feature_Servers_TextInputs */

const en_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Players' games and dedicated servers, with search and filters. Joining installs exactly the mod versions the server runs.`)
};

const es_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Partidas de jugadores y servidores dedicados, con búsqueda y filtros. Al unirte se instalan exactamente las versiones de los mods que usa el servidor.`)
};

const de_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spiele von Spielern und dedizierte Server, mit Suche und Filtern. Beim Beitreten werden genau die Mod-Versionen installiert, die auf dem Server laufen.`)
};

const fr_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Parties de joueurs et serveurs dédiés, avec recherche et filtres. En rejoignant un serveur, vous installez exactement les versions des mods qu’il utilise.`)
};

const it_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Partite dei giocatori e server dedicati, con ricerca e filtri. Quando entri vengono installate esattamente le versioni delle mod usate dal server.`)
};

const nl_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Games van spelers en dedicated servers, met zoeken en filters. Als je meedoet, worden precies de modversies geïnstalleerd die de server draait.`)
};

const pl_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Gry graczy i serwery dedykowane, z wyszukiwaniem i filtrami. Przy dołączaniu instalują się dokładnie te wersje modów, których używa serwer.`)
};

const pt_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Partidas de jogadores e servidores dedicados, com busca e filtros. Ao entrar, são instaladas exatamente as versões dos mods que o servidor usa.`)
};

const ru_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Игры других игроков и выделенные серверы, с поиском и фильтрами. При подключении устанавливаются именно те версии модов, что стоят на сервере.`)
};

const sv_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Spelares spel och dedikerade servrar, med sökning och filter. När du går med installeras exakt de moddversioner som servern kör.`)
};

const tr_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Oyuncuların oyunları ve özel sunucular, arama ve filtrelerle. Katıldığında sunucunun kullandığı mod sürümlerinin aynısı kurulur.`)
};

const zh_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`玩家的游戏和专用服务器，支持搜索和筛选。加入时会安装与服务器完全相同版本的模组。`)
};

const ja_launcher_feature_servers_text = /** @type {(inputs: Launcher_Feature_Servers_TextInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`プレイヤーのゲームと専用サーバーを検索、絞り込みできます。参加すると、サーバーと同じバージョンの MOD がインストールされます。`)
};

/**
* | output |
* | --- |
* | "Players' games and dedicated servers, with search and filters. Joining installs exactly the mod versions the server runs." |
*
* @param {Launcher_Feature_Servers_TextInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_feature_servers_text = /** @type {((inputs?: Launcher_Feature_Servers_TextInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Feature_Servers_TextInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_feature_servers_text(inputs)
	if (locale === "de") return de_launcher_feature_servers_text(inputs)
	if (locale === "fr") return fr_launcher_feature_servers_text(inputs)
	if (locale === "it") return it_launcher_feature_servers_text(inputs)
	if (locale === "nl") return nl_launcher_feature_servers_text(inputs)
	if (locale === "pl") return pl_launcher_feature_servers_text(inputs)
	if (locale === "pt") return pt_launcher_feature_servers_text(inputs)
	if (locale === "ru") return ru_launcher_feature_servers_text(inputs)
	if (locale === "sv") return sv_launcher_feature_servers_text(inputs)
	if (locale === "tr") return tr_launcher_feature_servers_text(inputs)
	if (locale === "zh") return zh_launcher_feature_servers_text(inputs)
	if (locale === "ja") return ja_launcher_feature_servers_text(inputs)
	return en_launcher_feature_servers_text(inputs)
});
