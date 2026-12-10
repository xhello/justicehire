import type { StaticImageData } from "next/image";
import cabinInterior from "@/assets/images/cabin-interior.jpg";
import cabinsRow from "@/assets/images/cabins-row.jpg";
import eqChairLd002 from "@/assets/images/eq-chair-ld002.jpg";
import eqHorizontal from "@/assets/images/eq-horizontal.jpg";
import eqLoungerLd001 from "@/assets/images/eq-lounger-ld001.jpg";
import eqMagicpad from "@/assets/images/eq-magicpad.jpg";
import eqMicroPressure from "@/assets/images/eq-micro-pressure.jpg";
import eqRhythmBed from "@/assets/images/eq-rhythm-bed.jpg";
import eqRobot from "@/assets/images/eq-robot.jpg";
import eqSeated from "@/assets/images/eq-seated.jpg";
import eqSoundproof from "@/assets/images/eq-soundproof.jpg";
import eqSoundproofDeluxe from "@/assets/images/eq-soundproof-deluxe.jpg";
import polandCentre from "@/assets/images/poland-centre.jpg";
import polandTermy from "@/assets/images/poland-termy.jpg";
import shopReception from "@/assets/images/shop-reception.jpg";

/**
 * Photos from www.tcmsalud.com. Only photos without people are used: the
 * site's painted banners, illustrated figures and the product shots that show
 * a person (or a body chart on a screen) were left out on purpose.
 */
export const photos = { shopReception, cabinInterior, cabinsRow, polandTermy, polandCentre };

/** Product photo per equipment key in the dictionaries; a missing key shows a placeholder. */
export const equipmentPhotos: Partial<Record<string, StaticImageData>> = {
  "micro-pressure": eqMicroPressure,
  robot: eqRobot,
  horizontal: eqHorizontal,
  seated: eqSeated,
  "soundproof-deluxe": eqSoundproofDeluxe,
  soundproof: eqSoundproof,
  "chair-ld002": eqChairLd002,
  "lounger-ld001": eqLoungerLd001,
  "rhythm-bed": eqRhythmBed,
  magicpad: eqMagicpad,
};
