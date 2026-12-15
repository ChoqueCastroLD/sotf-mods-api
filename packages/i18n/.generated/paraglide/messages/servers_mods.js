/* eslint-disable */
import * as registry from '../registry.js'
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown> }} Servers_ModsInputs */

const en_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("en", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("en", i?.count, {});
	const count__number = registry.number("en", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`No mods`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mods`)
	
};

const es_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("es", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("es", i?.count, {});
	const count__number = registry.number("es", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Sin mods`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mods`)
	
};

const de_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("de", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("de", i?.count, {});
	const count__number = registry.number("de", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Keine Mods`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} Mod`);
	return /** @type {LocalizedString} */ (`${count__number} Mods`)
	
};

const fr_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("fr", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("fr", i?.count, {});
	const count__number = registry.number("fr", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Aucun mod`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mods`)
	
};

const it_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("it", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("it", i?.count, {});
	const count__number = registry.number("it", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Nessuna mod`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mod`)
	
};

const nl_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("nl", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("nl", i?.count, {});
	const count__number = registry.number("nl", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Geen mods`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mods`)
	
};

const pl_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("pl", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("pl", i?.count, {});
	const count__number = registry.number("pl", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Brak modów`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`${count__number} mody`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`${count__number} modów`);
	return /** @type {LocalizedString} */ (`${count__number} moda`)
	
};

const pt_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("pt", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("pt", i?.count, {});
	const count__number = registry.number("pt", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Nenhum mod`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mods`)
	
};

const ru_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("ru", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("ru", i?.count, {});
	const count__number = registry.number("ru", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Без модов`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} мод`);
	if (count__plural === "few") return /** @type {LocalizedString} */ (`${count__number} мода`);
	if (count__plural === "many") return /** @type {LocalizedString} */ (`${count__number} модов`);
	return /** @type {LocalizedString} */ (`${count__number} мода`)
	
};

const sv_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("sv", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("sv", i?.count, {});
	const count__number = registry.number("sv", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Inga moddar`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} modd`);
	return /** @type {LocalizedString} */ (`${count__number} moddar`)
	
};

const tr_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("tr", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("tr", i?.count, {});
	const count__number = registry.number("tr", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Mod yok`);
	if (count__plural === "one") return /** @type {LocalizedString} */ (`${count__number} mod`);
	return /** @type {LocalizedString} */ (`${count__number} mod`)
	
};

const zh_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("zh", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("zh", i?.count, {});
	const count__number = registry.number("zh", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`无模组`);
	return /** @type {LocalizedString} */ (`${count__number} 个模组`)
	
};

const ja_servers_mods = /** @type {(inputs: Servers_ModsInputs) => LocalizedString} */ (i) => {const count__exact = registry.number("ja", i?.count, { maximumFractionDigits: 20 });
	const count__plural = registry.plural("ja", i?.count, {});
	const count__number = registry.number("ja", i?.count, {});
	if (count__exact === "0") return /** @type {LocalizedString} */ (`Mod なし`);
	return /** @type {LocalizedString} */ (`${count__number} 個の Mod`)
	
};

/**
* | count__exact | count__plural | output |
* | --- | --- | --- |
* | "0" | * | "No mods" |
* | * | "one" | "{count__number} mod" |
* | * | * | "{count__number} mods" |
*
* @param {Servers_ModsInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_mods = /** @type {((inputs: Servers_ModsInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_ModsInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_mods(inputs)
	if (locale === "de") return de_servers_mods(inputs)
	if (locale === "fr") return fr_servers_mods(inputs)
	if (locale === "it") return it_servers_mods(inputs)
	if (locale === "nl") return nl_servers_mods(inputs)
	if (locale === "pl") return pl_servers_mods(inputs)
	if (locale === "pt") return pt_servers_mods(inputs)
	if (locale === "ru") return ru_servers_mods(inputs)
	if (locale === "sv") return sv_servers_mods(inputs)
	if (locale === "tr") return tr_servers_mods(inputs)
	if (locale === "zh") return zh_servers_mods(inputs)
	if (locale === "ja") return ja_servers_mods(inputs)
	return en_servers_mods(inputs)
});
