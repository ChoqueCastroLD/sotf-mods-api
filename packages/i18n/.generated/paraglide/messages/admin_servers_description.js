/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Admin_Servers_DescriptionInputs */

const en_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers that run the SotF Mods Launcher Server mod and show up in SotF Mods Launcher. Feature good ones, hide problems, or ban the address they come from.`)
};

const es_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores que usan el mod SotF Mods Launcher Server y aparecen en SotF Mods Launcher. Destaca los buenos, oculta los problemáticos o bloquea la dirección desde la que llegan.`)
};

const de_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Server, auf denen der Server-Listing-Mod läuft und die im SotF Mods Launcher erscheinen. Gute Server hervorheben, problematische verbergen oder die Adresse sperren, von der sie kommen.`)
};

const fr_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Les serveurs qui utilisent le mod SotF Mods Launcher Server et apparaissent dans SotF Mods Launcher. Mettez en avant les bons, masquez ceux qui posent problème ou bannissez l’adresse d’où ils viennent.`)
};

const it_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`I server che usano la mod SotF Mods Launcher Server e compaiono in SotF Mods Launcher. Metti in evidenza quelli buoni, nascondi quelli problematici o banna l’indirizzo da cui arrivano.`)
};

const nl_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servers die de SotF Mods Launcher Server-mod draaien en in SotF Mods Launcher verschijnen. Zet goede servers in de kijker, verberg probleemgevallen of verban het adres waar ze vandaan komen.`)
};

const pl_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Serwery z modem SotF Mods Launcher Server, widoczne w SotF Mods Launcher. Wyróżniaj dobre, ukrywaj problematyczne albo blokuj adres, z którego pochodzą.`)
};

const pt_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servidores que rodam o mod SotF Mods Launcher Server e aparecem no SotF Mods Launcher. Destaque os bons, oculte os problemáticos ou bloqueie o endereço de onde eles vêm.`)
};

const ru_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Серверы с модом SotF Mods Launcher Server, которые видны в SotF Mods Launcher. Выделяйте хорошие, скрывайте проблемные или блокируйте адрес, с которого они приходят.`)
};

const sv_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Servrar som kör SotF Mods Launcher Server-modden och syns i SotF Mods Launcher. Lyft fram bra servrar, dölj problem eller spärra adressen de kommer från.`)
};

const tr_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher Server modunu çalıştıran ve SotF Mods Launcher’da görünen sunucular. İyi olanları öne çıkar, sorunlu olanları gizle veya geldikleri adresi yasakla.`)
};

const zh_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`运行 SotF Mods Launcher Server 模组并显示在 SotF Mods Launcher 中的服务器。可以推荐优质服务器、隐藏有问题的服务器，或封禁其来源地址。`)
};

const ja_admin_servers_description = /** @type {(inputs: Admin_Servers_DescriptionInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`SotF Mods Launcher Server mod を導入し、SotF Mods Launcher に表示されるサーバーです。良いサーバーを注目に設定し、問題のあるものは非表示にするか、送信元アドレスを禁止します。`)
};

/**
* | output |
* | --- |
* | "Servers that run the SotF Mods Launcher Server mod and show up in SotF Mods Launcher. Feature good ones, hide problems, or ban the address they come from." |
*
* @param {Admin_Servers_DescriptionInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const admin_servers_description = /** @type {((inputs?: Admin_Servers_DescriptionInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Admin_Servers_DescriptionInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_admin_servers_description(inputs)
	if (locale === "de") return de_admin_servers_description(inputs)
	if (locale === "fr") return fr_admin_servers_description(inputs)
	if (locale === "it") return it_admin_servers_description(inputs)
	if (locale === "nl") return nl_admin_servers_description(inputs)
	if (locale === "pl") return pl_admin_servers_description(inputs)
	if (locale === "pt") return pt_admin_servers_description(inputs)
	if (locale === "ru") return ru_admin_servers_description(inputs)
	if (locale === "sv") return sv_admin_servers_description(inputs)
	if (locale === "tr") return tr_admin_servers_description(inputs)
	if (locale === "zh") return zh_admin_servers_description(inputs)
	if (locale === "ja") return ja_admin_servers_description(inputs)
	return en_admin_servers_description(inputs)
});
