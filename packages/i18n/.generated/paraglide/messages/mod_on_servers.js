/* eslint-disable */
import * as registry from '../registry.js'
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Mod_On_ServersInputs */

const en_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("en", i?.count, {});
	const count__number = registry.number("en", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Running on ${count__number} server now`);
	return /** @type {LocalizedString} */ (`Running on ${count__number} servers now`)
	
};

const es_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("es", i?.count, {});
	const count__number = registry.number("es", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`En ${count__number} servidor ahora`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`En ${count__number} servidores ahora`);
	return /** @type {LocalizedString} */ (`En ${count__number} servidores ahora`)
	
};

const de_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("de", i?.count, {});
	const count__number = registry.number("de", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Läuft gerade auf ${count__number} Server`);
	return /** @type {LocalizedString} */ (`Läuft gerade auf ${count__number} Servern`)
	
};

const fr_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("fr", i?.count, {});
	const count__number = registry.number("fr", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Sur ${count__number} serveur en ce moment`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Sur ${count__number} serveurs en ce moment`);
	return /** @type {LocalizedString} */ (`Sur ${count__number} serveurs en ce moment`)
	
};

const it_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("it", i?.count, {});
	const count__number = registry.number("it", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Su ${count__number} server adesso`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Su ${count__number} server adesso`);
	return /** @type {LocalizedString} */ (`Su ${count__number} server adesso`)
	
};

const nl_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("nl", i?.count, {});
	const count__number = registry.number("nl", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Draait nu op ${count__number} server`);
	return /** @type {LocalizedString} */ (`Draait nu op ${count__number} servers`)
	
};

const pl_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("pl", i?.count, {});
	const count__number = registry.number("pl", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Działa teraz na ${count__number} serwerze`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`Działa teraz na ${count__number} serwerach`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Działa teraz na ${count__number} serwerach`);
	return /** @type {LocalizedString} */ (`Działa teraz na ${count__number} serwera`)
	
};

const pt_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("pt", i?.count, {});
	const count__number = registry.number("pt", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Em ${count__number} servidor agora`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Em ${count__number} servidores agora`);
	return /** @type {LocalizedString} */ (`Em ${count__number} servidores agora`)
	
};

const ru_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("ru", i?.count, {});
	const count__number = registry.number("ru", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Сейчас на ${count__number} сервере`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`Сейчас на ${count__number} серверах`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`Сейчас на ${count__number} серверах`);
	return /** @type {LocalizedString} */ (`Сейчас на ${count__number} сервера`)
	
};

const sv_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("sv", i?.count, {});
	const count__number = registry.number("sv", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Körs på ${count__number} server nu`);
	return /** @type {LocalizedString} */ (`Körs på ${count__number} servrar nu`)
	
};

const tr_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {const count__plural = registry.plural("tr", i?.count, {});
	const count__number = registry.number("tr", i?.count, {});
	if (count__plural === "one") return /** @type {LocalizedString} */ (`Şu anda ${count__number} sunucuda`);
	return /** @type {LocalizedString} */ (`Şu anda ${count__number} sunucuda`)
	
};

const zh_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {
	const count__plural = registry.plural("zh", i?.count, {});
	const count__number = registry.number("zh", i?.count, {});return /** @type {LocalizedString} */ (`当前有 ${count__number} 个服务器使用`)
};

const ja_mod_on_servers = /** @type {(inputs: Mod_On_ServersInputs) => LocalizedString} */ (i) => {
	const count__plural = registry.plural("ja", i?.count, {});
	const count__number = registry.number("ja", i?.count, {});return /** @type {LocalizedString} */ (`現在 ${count__number} 台のサーバーで使用中`)
};

/**
* | count__plural | output |
* | --- | --- |
* | "one" | "Running on {count__number} server now" |
* | * | "Running on {count__number} servers now" |
*
* @param {Mod_On_ServersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const mod_on_servers = /** @type {((inputs: Mod_On_ServersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Mod_On_ServersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_mod_on_servers(inputs)
	if (locale === "de") return de_mod_on_servers(inputs)
	if (locale === "fr") return fr_mod_on_servers(inputs)
	if (locale === "it") return it_mod_on_servers(inputs)
	if (locale === "nl") return nl_mod_on_servers(inputs)
	if (locale === "pl") return pl_mod_on_servers(inputs)
	if (locale === "pt") return pt_mod_on_servers(inputs)
	if (locale === "ru") return ru_mod_on_servers(inputs)
	if (locale === "sv") return sv_mod_on_servers(inputs)
	if (locale === "tr") return tr_mod_on_servers(inputs)
	if (locale === "zh") return zh_mod_on_servers(inputs)
	if (locale === "ja") return ja_mod_on_servers(inputs)
	return en_mod_on_servers(inputs)
});
