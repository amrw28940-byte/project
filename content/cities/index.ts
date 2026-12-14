import type { Locale } from "@/i18n/routing";
import type { City, CityLabels } from "./types";
import { EN_CITIES } from "./en";
import { FR_CITIES } from "./fr";
import { DE_CITIES } from "./de";
import { ES_CITIES } from "./es";
import { IT_CITIES } from "./it";
import { RU_CITIES } from "./ru";

export type { City, CityLabels } from "./types";

export const CITIES: City[] = [...EN_CITIES, ...FR_CITIES, ...DE_CITIES, ...ES_CITIES, ...IT_CITIES, ...RU_CITIES];

export const CITIES_UPDATED = "2026-12-13";

export const findCity = (locale: string, slug: string) => CITIES.find((c) => c.locale === locale && c.slug === slug);

export const citiesOfMarket = (locale: string, market: string) =>
  CITIES.filter((c) => c.locale === locale && c.market === market);

export const CITY_LABELS: Record<Exclude<Locale, "ar">, CityLabels> = {
  en: {
    sectorsTitle: (c) => `Websites built for ${c}'s industries`,
    localTitle: (c) => `Local SEO for ${c}`,
    localLead: (c) => `We write content and structure your site around the areas of ${c} your customers actually search for.`,
    citiesTitle: (c) => `Web design in cities across ${c}`,
    citiesLead: "Every city has its own industries and search habits. Each page explains how we build for that local market.",
    nearbyTitle: "Web design in other cities",
  },
  fr: {
    sectorsTitle: (c) => `Des sites pensés pour les secteurs de ${c}`,
    localTitle: (c) => `Référencement local à ${c}`,
    localLead: (c) => `Nous structurons votre site et vos contenus autour des quartiers de ${c} que vos clients recherchent vraiment.`,
    citiesTitle: (c) => `Création de site internet dans les villes : ${c}`,
    citiesLead: "Chaque ville a ses secteurs et ses habitudes de recherche. Chaque page explique comment nous construisons pour ce marché local.",
    nearbyTitle: "Création de site internet dans d'autres villes",
  },
  de: {
    sectorsTitle: (c) => `Websites für die Branchen in ${c}`,
    localTitle: (c) => `Lokales SEO für ${c}`,
    localLead: (c) => `Wir richten Struktur und Inhalte Ihrer Website auf die Stadtteile von ${c} aus, nach denen Ihre Kunden wirklich suchen.`,
    citiesTitle: (c) => `Webdesign in Städten: ${c}`,
    citiesLead: "Jede Stadt hat eigene Branchen und Suchgewohnheiten. Jede Seite zeigt, wie wir für diesen lokalen Markt bauen.",
    nearbyTitle: "Webdesign in weiteren Städten",
  },
  es: {
    sectorsTitle: (c) => `Webs pensadas para los sectores de ${c}`,
    localTitle: (c) => `SEO local en ${c}`,
    localLead: (c) => `Estructuramos tu web y sus contenidos según las zonas de ${c} que tus clientes realmente buscan.`,
    citiesTitle: (c) => `Diseño web por ciudades: ${c}`,
    citiesLead: "Cada ciudad tiene sus sectores y su forma de buscar. Cada página explica cómo trabajamos para ese mercado local.",
    nearbyTitle: "Diseño web en otras ciudades",
  },
  it: {
    sectorsTitle: (c) => `Siti pensati per i settori di ${c}`,
    localTitle: (c) => `SEO locale a ${c}`,
    localLead: (c) => `Strutturiamo il sito e i contenuti intorno alle zone di ${c} che i tuoi clienti cercano davvero.`,
    citiesTitle: (c) => `Realizzazione siti web nelle città: ${c}`,
    citiesLead: "Ogni città ha i suoi settori e le sue abitudini di ricerca. Ogni pagina spiega come lavoriamo per quel mercato locale.",
    nearbyTitle: "Realizzazione siti web in altre città",
  },
  ru: {
    sectorsTitle: (c) => `Сайты для отраслей города: ${c}`,
    localTitle: (c) => `Локальное SEO: ${c}`,
    localLead: (c) => `Мы строим структуру и контент сайта вокруг районов (${c}), которые на самом деле ищут ваши клиенты.`,
    citiesTitle: (c) => `Разработка сайтов по городам: ${c}`,
    citiesLead: "У каждого города свои отрасли и привычки поиска. На каждой странице — как мы работаем для этого рынка.",
    nearbyTitle: "Разработка сайтов в других городах",
  },
};
