// Photos of the menu items, shared by the Cart and the Home page.
// PHOTOS are small (fast to load, used in lists); LARGE_PHOTOS are only downloaded when a customer
// opens the large photo view.
import classicCroissant from "@/imports/classicCroissant2-edited.jpg";
import painAuChocolat from "@/imports/painAu-edited.jpg";
import beefSpecial from "@/imports/beefSpecial-edited.jpg";
import spinach from "@/imports/spinach3-edited.jpg";
import hazelnutPainSuisse from "@/imports/hazelnut1-edited.jpg";
import eggTart from "@/imports/eggTart-edited.jpg";
import bananaCheddarPainSuisse from "@/imports/banana-edited.jpg";
import applePie from "@/imports/applepie-edited.jpg";
import tomatoConfit from "@/imports/tomatoconfit2-edited.jpg";
import mixBerry from "@/imports/mixBerry-edited.jpg";
import almondChoco from "@/imports/almondChocolatine2-edited.jpg";
import mushroom from "@/imports/mushroom1-edited.jpg";
import cheddar from "@/imports/cheddar-edited.jpg";
import darkChocoCookies from "@/imports/darkChocoCookies-edited.jpg";
import beefParmesan from "@/imports/beefParmesan1-edited.jpg";
import cookiesOriginal from "@/imports/cookiesOriginal-edited.jpg";
import pistachioChoco from "@/imports/pistachioChoco-edited.jpg";
import peanutButterPainAu from "@/imports/peanutButterPainAu1-edited.jpg";
import cinnamonBun from "@/imports/cinnamonBun-edited.jpg";
import pistachioCroissant from "@/imports/pistachioCroissant-edited.jpg";
// full size photos, only downloaded when a customer opens the large view
import classicCroissantLarge from "@/imports/classicCroissant2.jpeg";
import painAuChocolatLarge from "@/imports/painAu.jpeg";
import beefSpecialLarge from "@/imports/beefSpecial.jpeg";
import spinachLarge from "@/imports/spinach3.jpeg";
import hazelnutPainSuisseLarge from "@/imports/hazelnut1.jpeg";
import eggTartLarge from "@/imports/eggTart.jpeg";
import bananaCheddarPainSuisseLarge from "@/imports/banana.jpeg";
import applePieLarge from "@/imports/applepie2.jpeg";
import tomatoConfitLarge from "@/imports/tomatoconfit2.jpeg";
import mixBerryLarge from "@/imports/mixBerry.jpeg";
import almondChocoLarge from "@/imports/almondChocolatine2.jpeg";
import mushroomLarge from "@/imports/mushroom1.jpeg";
import cheddarLarge from "@/imports/cheddar.jpeg";
import darkChocoCookiesLarge from "@/imports/darkChocoCookies.jpeg";
import beefParmesanLarge from "@/imports/beefParmesan1.jpeg";
import cookiesOriginalLarge from "@/imports/cookiesOriginal.jpeg";
import pistachioChocoLarge from "@/imports/pistachioChoco.jpeg";
import peanutButterPainAuLarge from "@/imports/peanutButterPainAu1.jpeg";
import cinnamonBunLarge from "@/imports/cinnamonBun.jpeg";
import pistachioCroissantLarge from "@/imports/pistachioCroissant.jpeg";

// Photo for each product id, used in the menu list and the order list
export const PHOTOS: Record<string, string> = {
  "c-01": classicCroissant,
  "c-02": painAuChocolat,
  "c-03": cinnamonBun,
  "c-04": pistachioCroissant,
  "c-05": pistachioChoco,
  "c-06": almondChoco,
  "c-07": hazelnutPainSuisse,
  "c-08": bananaCheddarPainSuisse,
  "c-09": applePie,
  "c-10": mixBerry,
  "c-11": peanutButterPainAu,
  "c-12": eggTart,
  "c-13": beefSpecial,
  "c-14": beefParmesan,
  "c-15": mushroom,
  "c-16": spinach,
  "c-17": cheddar,
  "c-18": tomatoConfit,
  "ck-01": cookiesOriginal,
  "ck-02": darkChocoCookies,
};

// Large version of each photo, shown when a customer taps or clicks a photo
export const LARGE_PHOTOS: Record<string, string> = {
  "c-01": classicCroissantLarge,
  "c-02": painAuChocolatLarge,
  "c-03": cinnamonBunLarge,
  "c-04": pistachioCroissantLarge,
  "c-05": pistachioChocoLarge,
  "c-06": almondChocoLarge,
  "c-07": hazelnutPainSuisseLarge,
  "c-08": bananaCheddarPainSuisseLarge,
  "c-09": applePieLarge,
  "c-10": mixBerryLarge,
  "c-11": peanutButterPainAuLarge,
  "c-12": eggTartLarge,
  "c-13": beefSpecialLarge,
  "c-14": beefParmesanLarge,
  "c-15": mushroomLarge,
  "c-16": spinachLarge,
  "c-17": cheddarLarge,
  "c-18": tomatoConfitLarge,
  "ck-01": cookiesOriginalLarge,
  "ck-02": darkChocoCookiesLarge,
};
