/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_LeadInputs */

const en_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A launcher inside Sons of the Forest, in the style of Minecraft's. Mods, modpacks, builds, servers and profiles live in one menu that opens when you press Play in Steam, before the game appears.`)
};

const es_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un launcher dentro de Sons of the Forest, al estilo del de Minecraft. Mods, modpacks, builds, servidores y perfiles están en un mismo menú que se abre al pulsar Play en Steam, antes de que aparezca el juego.`)
};

const de_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ein Launcher direkt in Sons of the Forest, nach dem Vorbild von Minecraft. Mods, Modpacks, Builds, Server und Profile liegen in einem Menü, das sich öffnet, wenn du in Steam auf Play drückst, noch bevor das Spiel erscheint.`)
};

const fr_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un launcher dans Sons of the Forest, dans le style de celui de Minecraft. Mods, modpacks, builds, serveurs et profils sont réunis dans un menu qui s’ouvre quand vous appuyez sur Play dans Steam, avant que le jeu n’apparaisse.`)
};

const it_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Un launcher dentro Sons of the Forest, nello stile di quello di Minecraft. Mod, modpack, build, server e profili stanno in un unico menu che si apre quando premi Play su Steam, prima che compaia il gioco.`)
};

const nl_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Een launcher in Sons of the Forest, in de stijl van die van Minecraft. Mods, modpacks, builds, servers en profielen staan in één menu dat opent als je in Steam op Play drukt, nog voordat de game verschijnt.`)
};

const pl_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Launcher w Sons of the Forest, wzorowany na launcherze Minecraft. Mody, modpacki, buildy, serwery i profile są w jednym menu, które otwiera się po kliknięciu Play w Steam, zanim pojawi się gra.`)
};

const pt_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Um launcher dentro de Sons of the Forest, no estilo do launcher do Minecraft. Mods, modpacks, builds, servidores e perfis ficam em um só menu, que abre quando você clica em Play na Steam, antes de o jogo aparecer.`)
};

const ru_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Лаунчер внутри Sons of the Forest, как в Minecraft. Моды, модпаки, постройки, серверы и профили собраны в одном меню, которое открывается, когда вы нажимаете Play в Steam, ещё до появления игры.`)
};

const sv_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`En launcher inne i Sons of the Forest, i samma stil som den i Minecraft. Moddar, modpaket, byggen, servrar och profiler finns i en meny som öppnas när du trycker på Play i Steam, innan spelet visas.`)
};

const tr_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sons of the Forest içinde çalışan, Minecraft'takine benzer bir başlatıcı. Modlar, mod paketleri, yapılar, sunucular ve profiller tek bir menüde. Bu menü Steam'de Play'e bastığında, oyun açılmadan önce gelir.`)
};

const zh_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`一个运行在 Sons of the Forest 内的启动器，风格类似 Minecraft 的启动器。模组、整合包、建筑、服务器和配置都在同一个菜单里。在 Steam 中点击 Play 后，菜单会在游戏画面出现前打开。`)
};

const ja_launcher_lead = /** @type {(inputs: Launcher_LeadInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Minecraft のランチャーのような、Sons of the Forest の中で動くランチャーです。Steam で Play を押すと、ゲームが表示される前にメニューが開き、MOD、Modパック、建築、サーバー、プロファイルをひとつの画面で扱えます。`)
};

/**
* | output |
* | --- |
* | "A launcher inside Sons of the Forest, in the style of Minecraft's. Mods, modpacks, builds, servers and profiles live in one menu that opens when you press Pl..." |
*
* @param {Launcher_LeadInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_lead = /** @type {((inputs?: Launcher_LeadInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_LeadInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_lead(inputs)
	if (locale === "de") return de_launcher_lead(inputs)
	if (locale === "fr") return fr_launcher_lead(inputs)
	if (locale === "it") return it_launcher_lead(inputs)
	if (locale === "nl") return nl_launcher_lead(inputs)
	if (locale === "pl") return pl_launcher_lead(inputs)
	if (locale === "pt") return pt_launcher_lead(inputs)
	if (locale === "ru") return ru_launcher_lead(inputs)
	if (locale === "sv") return sv_launcher_lead(inputs)
	if (locale === "tr") return tr_launcher_lead(inputs)
	if (locale === "zh") return zh_launcher_lead(inputs)
	if (locale === "ja") return ja_launcher_lead(inputs)
	return en_launcher_lead(inputs)
});
