/* eslint-disable */
import { getLocale, experimentalStaticLocale } from '../runtime.js';

/** @typedef {import('../runtime.js').LocalizedString} LocalizedString */

/** @typedef {{}} Launcher_Faq_Skip_AInputs */

const en_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Set show_launcher = false in UserData/_Redloader.cfg, or add --no-launcher to the game's launch options in Steam. Dedicated servers never show it.`)
};

const es_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Pon show_launcher = false en UserData/_Redloader.cfg o añade --no-launcher a las opciones de lanzamiento del juego en Steam. Los servidores dedicados nunca lo muestran.`)
};

const de_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Setze show_launcher = false in UserData/_Redloader.cfg oder füge --no-launcher zu den Startoptionen des Spiels in Steam hinzu. Dedizierte Server zeigen es nie an.`)
};

const fr_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Mettez show_launcher = false dans UserData/_Redloader.cfg, ou ajoutez --no-launcher aux options de lancement du jeu dans Steam. Les serveurs dédiés ne l’affichent jamais.`)
};

const it_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Imposta show_launcher = false in UserData/_Redloader.cfg, oppure aggiungi --no-launcher alle opzioni di avvio del gioco su Steam. I server dedicati non lo mostrano mai.`)
};

const nl_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Zet show_launcher = false in UserData/_Redloader.cfg, of voeg --no-launcher toe aan de startopties van de game in Steam. Dedicated servers tonen het nooit.`)
};

const pl_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Ustaw show_launcher = false w UserData/_Redloader.cfg albo dodaj --no-launcher do opcji uruchamiania gry w Steam. Serwery dedykowane nigdy go nie pokazują.`)
};

const pt_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Defina show_launcher = false em UserData/_Redloader.cfg ou adicione --no-launcher às opções de inicialização do jogo na Steam. Servidores dedicados nunca mostram o menu.`)
};

const ru_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Укажите show_launcher = false в UserData/_Redloader.cfg или добавьте --no-launcher в параметры запуска игры в Steam. На выделенных серверах меню не показывается.`)
};

const sv_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`Sätt show_launcher = false i UserData/_Redloader.cfg, eller lägg till --no-launcher i spelets startalternativ i Steam. Dedikerade servrar visar den aldrig.`)
};

const tr_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`UserData/_Redloader.cfg içinde show_launcher = false ayarla ya da Steam'de oyunun başlatma seçeneklerine --no-launcher ekle. Özel sunucular bu menüyü hiç göstermez.`)
};

const zh_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`在 UserData/_Redloader.cfg 中设置 show_launcher = false，或在 Steam 中把 --no-launcher 添加到游戏的启动选项。专用服务器从不显示该菜单。`)
};

const ja_launcher_faq_skip_a = /** @type {(inputs: Launcher_Faq_Skip_AInputs) => LocalizedString} */ () => {
	return /** @type {LocalizedString} */ (`UserData/_Redloader.cfg で show_launcher = false を設定するか、Steam でゲームの起動オプションに --no-launcher を追加してください。専用サーバーではメニューは表示されません。`)
};

/**
* | output |
* | --- |
* | "Set show_launcher = false in UserData/_Redloader.cfg, or add --no-launcher to the game's launch options in Steam. Dedicated servers never show it." |
*
* @param {Launcher_Faq_Skip_AInputs} inputs
* @param {{ locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }} options
* @returns {LocalizedString}
*/
export const launcher_faq_skip_a = /** @type {((inputs?: Launcher_Faq_Skip_AInputs, options?: { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }) => LocalizedString) & import('../runtime.js').MessageMetadata<Launcher_Faq_Skip_AInputs, { locale?: "en" | "es" | "de" | "fr" | "it" | "nl" | "pl" | "pt" | "ru" | "sv" | "tr" | "zh" | "ja" }, {}>} */ ((inputs = {}, options = {}) => {
	const locale = experimentalStaticLocale ?? options.locale ?? getLocale()
	if (locale === "es") return es_launcher_faq_skip_a(inputs)
	if (locale === "de") return de_launcher_faq_skip_a(inputs)
	if (locale === "fr") return fr_launcher_faq_skip_a(inputs)
	if (locale === "it") return it_launcher_faq_skip_a(inputs)
	if (locale === "nl") return nl_launcher_faq_skip_a(inputs)
	if (locale === "pl") return pl_launcher_faq_skip_a(inputs)
	if (locale === "pt") return pt_launcher_faq_skip_a(inputs)
	if (locale === "ru") return ru_launcher_faq_skip_a(inputs)
	if (locale === "sv") return sv_launcher_faq_skip_a(inputs)
	if (locale === "tr") return tr_launcher_faq_skip_a(inputs)
	if (locale === "zh") return zh_launcher_faq_skip_a(inputs)
	if (locale === "ja") return ja_launcher_faq_skip_a(inputs)
	return en_launcher_faq_skip_a(inputs)
});
