/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Servers_IntroInputs */

const en_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers that run the SotF Mods Launcher Server mod, online right now. When you join with SotF Mods Launcher it installs the exact mods the server uses.`)
};

const es_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores con el mod SotF Mods Launcher Server que están en línea ahora mismo. Si te unes con SotF Mods Launcher, instala los mods exactos que usa el servidor.`)
};

const de_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server mit dem Mod SotF Mods Launcher Server, die gerade online sind. Wenn du mit SotF Mods Launcher beitrittst, installiert er genau die Mods, die der Server nutzt.`)
};

const fr_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les serveurs qui utilisent le mod SotF Mods Launcher Server et sont en ligne en ce moment. Si vous rejoignez avec SotF Mods Launcher, il installe exactement les mods du serveur.`)
};

const it_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server che usano la mod SotF Mods Launcher Server e sono online in questo momento. Se entri con SotF Mods Launcher, installa esattamente le mod usate dal server.`)
};

const nl_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers met de mod SotF Mods Launcher Server die nu online zijn. Doe je mee via SotF Mods Launcher, dan installeert die precies de mods die de server gebruikt.`)
};

const pl_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery z modem SotF Mods Launcher Server, które są teraz online. Gdy dołączysz przez SotF Mods Launcher, zainstaluje on dokładnie te mody, których używa serwer.`)
};

const pt_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores com o mod SotF Mods Launcher Server que estão online agora. Ao entrar pelo SotF Mods Launcher, ele instala exatamente os mods que o servidor usa.`)
};

const ru_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы с модом SotF Mods Launcher Server, которые сейчас онлайн. Если подключиться через SotF Mods Launcher, он установит те же моды, что и на сервере.`)
};

const sv_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar som kör modden SotF Mods Launcher Server och är online just nu. Går du med via SotF Mods Launcher installerar den exakt de moddar som servern använder.`)
};

const tr_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher Server modunu kullanan ve şu anda çevrim içi olan sunucular. SotF Mods Launcher ile katıldığında sunucunun kullandığı modların aynısını kurar.`)
};

const zh_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`运行 SotF Mods Launcher Server 模组且当前在线的服务器。通过 SotF Mods Launcher 加入时，会安装与服务器完全相同的模组。`)
};

const ja_servers_intro = /** @type {(inputs: Servers_IntroInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher Server Mod を導入していて、現在オンラインのサーバーです。SotF Mods Launcher で参加すると、サーバーと同じ Mod がインストールされます。`)
};

/**
* | output |
* | --- |
* | "Servers that run the SotF Mods Launcher Server mod, online right now. When you join with SotF Mods Launcher it installs the exact mods the server uses." |
*
* @param {Servers_IntroInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_intro = /** @type {((inputs?: Servers_IntroInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_IntroInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_intro(inputs)
	if (locale === "de") return de_servers_intro(inputs)
	if (locale === "fr") return fr_servers_intro(inputs)
	if (locale === "it") return it_servers_intro(inputs)
	if (locale === "nl") return nl_servers_intro(inputs)
	if (locale === "pl") return pl_servers_intro(inputs)
	if (locale === "pt") return pt_servers_intro(inputs)
	if (locale === "ru") return ru_servers_intro(inputs)
	if (locale === "sv") return sv_servers_intro(inputs)
	if (locale === "tr") return tr_servers_intro(inputs)
	if (locale === "zh") return zh_servers_intro(inputs)
	if (locale === "ja") return ja_servers_intro(inputs)
	return en_servers_intro(inputs)
});
