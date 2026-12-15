/* eslint-disable */
import * as registry from '../registry.js'
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{ count: NonNullable<unknown>, max: NonNullable<unknown> }} Servers_PlayersInputs */

const en_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("en", i?.count, {});
	const max__number = registry.number("en", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} of ${max__number} players`)
};

const es_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("es", i?.count, {});
	const max__number = registry.number("es", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} de ${max__number} jugadores`)
};

const de_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("de", i?.count, {});
	const max__number = registry.number("de", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} von ${max__number} Spielern`)
};

const fr_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("fr", i?.count, {});
	const max__number = registry.number("fr", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} joueurs sur ${max__number}`)
};

const it_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("it", i?.count, {});
	const max__number = registry.number("it", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} giocatori su ${max__number}`)
};

const nl_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("nl", i?.count, {});
	const max__number = registry.number("nl", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} van ${max__number} spelers`)
};

const pl_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("pl", i?.count, {});
	const max__number = registry.number("pl", i?.max, {});return /** @type {LocalizedString} */ (`Gracze: ${count__number} z ${max__number}`)
};

const pt_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("pt", i?.count, {});
	const max__number = registry.number("pt", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} de ${max__number} jogadores`)
};

const ru_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("ru", i?.count, {});
	const max__number = registry.number("ru", i?.max, {});return /** @type {LocalizedString} */ (`Игроки: ${count__number} из ${max__number}`)
};

const sv_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("sv", i?.count, {});
	const max__number = registry.number("sv", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} av ${max__number} spelare`)
};

const tr_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("tr", i?.count, {});
	const max__number = registry.number("tr", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} / ${max__number} oyuncu`)
};

const zh_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("zh", i?.count, {});
	const max__number = registry.number("zh", i?.max, {});return /** @type {LocalizedString} */ (`${count__number}/${max__number} 名玩家`)
};

const ja_servers_players = /** @type {(inputs: Servers_PlayersInputs) => LocalizedString} */ (i) => {
	const count__number = registry.number("ja", i?.count, {});
	const max__number = registry.number("ja", i?.max, {});return /** @type {LocalizedString} */ (`${count__number} / ${max__number} 人`)
};

/**
* | output |
* | --- |
* | "{count__number} of {max__number} players" |
*
* @param {Servers_PlayersInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const servers_players = /** @type {((inputs: Servers_PlayersInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Servers_PlayersInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_servers_players(inputs)
	if (locale === "de") return de_servers_players(inputs)
	if (locale === "fr") return fr_servers_players(inputs)
	if (locale === "it") return it_servers_players(inputs)
	if (locale === "nl") return nl_servers_players(inputs)
	if (locale === "pl") return pl_servers_players(inputs)
	if (locale === "pt") return pt_servers_players(inputs)
	if (locale === "ru") return ru_servers_players(inputs)
	if (locale === "sv") return sv_servers_players(inputs)
	if (locale === "tr") return tr_servers_players(inputs)
	if (locale === "zh") return zh_servers_players(inputs)
	if (locale === "ja") return ja_servers_players(inputs)
	return en_servers_players(inputs)
});
