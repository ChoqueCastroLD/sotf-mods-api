/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Install_NoteInputs */

const en_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`The first start takes a few minutes while RedLoader prepares the game once. After that the menu appears in about a second.`)
};

const es_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`El primer inicio tarda unos minutos mientras RedLoader prepara el juego por única vez. Después, el menú aparece en un segundo aproximadamente.`)
};

const de_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Der erste Start dauert ein paar Minuten, weil RedLoader das Spiel einmalig vorbereitet. Danach erscheint das Menü in etwa einer Sekunde.`)
};

const fr_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Le premier lancement prend quelques minutes, le temps que RedLoader prépare le jeu une fois pour toutes. Ensuite, le menu apparaît en une seconde environ.`)
};

const it_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Il primo avvio richiede qualche minuto, mentre RedLoader prepara il gioco una sola volta. Dopo, il menu compare in circa un secondo.`)
};

const nl_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`De eerste start duurt een paar minuten, omdat RedLoader de game eenmalig voorbereidt. Daarna verschijnt het menu in ongeveer een seconde.`)
};

const pl_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pierwsze uruchomienie trwa kilka minut, bo RedLoader jednorazowo przygotowuje grę. Potem menu pojawia się po około sekundzie.`)
};

const pt_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`A primeira inicialização leva alguns minutos, enquanto o RedLoader prepara o jogo uma única vez. Depois disso, o menu aparece em cerca de um segundo.`)
};

const ru_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Первый запуск занимает несколько минут: RedLoader один раз подготавливает игру. После этого меню появляется примерно за секунду.`)
};

const sv_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Första starten tar några minuter medan RedLoader förbereder spelet en gång. Därefter visas menyn på ungefär en sekund.`)
};

const tr_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`İlk açılış birkaç dakika sürer, çünkü RedLoader oyunu bir kereliğine hazırlar. Sonrasında menü yaklaşık bir saniyede açılır.`)
};

const zh_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`首次启动需要几分钟，RedLoader 会对游戏做一次性准备。之后菜单大约一秒就会出现。`)
};

const ja_launcher_install_note = /** @type {(inputs: Launcher_Install_NoteInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`初回の起動は、RedLoader がゲームを一度だけ準備するため数分かかります。2 回目以降はメニューが 1 秒ほどで表示されます。`)
};

/**
* | output |
* | --- |
* | "The first start takes a few minutes while RedLoader prepares the game once. After that the menu appears in about a second." |
*
* @param {Launcher_Install_NoteInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_install_note = /** @type {((inputs?: Launcher_Install_NoteInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Install_NoteInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_install_note(inputs)
	if (locale === "de") return de_launcher_install_note(inputs)
	if (locale === "fr") return fr_launcher_install_note(inputs)
	if (locale === "it") return it_launcher_install_note(inputs)
	if (locale === "nl") return nl_launcher_install_note(inputs)
	if (locale === "pl") return pl_launcher_install_note(inputs)
	if (locale === "pt") return pt_launcher_install_note(inputs)
	if (locale === "ru") return ru_launcher_install_note(inputs)
	if (locale === "sv") return sv_launcher_install_note(inputs)
	if (locale === "tr") return tr_launcher_install_note(inputs)
	if (locale === "zh") return zh_launcher_install_note(inputs)
	if (locale === "ja") return ja_launcher_install_note(inputs)
	return en_launcher_install_note(inputs)
});
