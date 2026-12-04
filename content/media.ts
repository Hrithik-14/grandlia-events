import type { Media } from "./types";

/* Grandlia's own photography (the brand unveiling; 480×640 originals from Instagram). */
import unveilingDrape from "@/public/media/grandlia/unveiling-drape.jpg";
import unveilingGuests from "@/public/media/grandlia/unveiling-guests.jpg";
import unveilingMoment from "@/public/media/grandlia/unveiling-moment.jpg";
import unveilingVenue from "@/public/media/grandlia/unveiling-venue.jpg";

/*
 * Illustrative imagery: CC0 / public-domain photographs sourced via Openverse
 * (WordPress Photo Directory, Rawpixel, Wikimedia). Shown only to demonstrate the
 * design, always tagged "Illustrative" on the site, and to be replaced by
 * Grandlia's own photography. Full credits: public/media/illustrative/credits.json
 *
 * Kept out of use (files and credits stay, nothing imports them): weddingStageKerala (a deity idol and ritual lamps
 * on the stage), preweddingRangoli (a rangoli of ritual diyas) and preweddingShells (ritual shells). Religious
 * iconography and ceremony items are not used as general event photography.
 */
import birthdayBalloonsImg from "@/public/media/illustrative/birthday/birthdayBalloons.jpg";
import birthdayCakeImg from "@/public/media/illustrative/birthday/birthdayCake.jpg";
import birthdayGoldImg from "@/public/media/illustrative/birthday/birthdayGold.jpg";
import birthdaySoftImg from "@/public/media/illustrative/birthday/birthdaySoft.jpg";
import birthdayTableImg from "@/public/media/illustrative/birthday/birthdayTable.jpg";
import corporateAuditoriumImg from "@/public/media/illustrative/corporate/corporateAuditorium.jpg";
import corporateBallroomImg from "@/public/media/illustrative/corporate/corporateBallroom.jpg";
import corporateConferenceImg from "@/public/media/illustrative/corporate/corporateConference.jpg";
import corporateDinnerImg from "@/public/media/illustrative/corporate/corporateDinner.jpg";
import corporateGalaImg from "@/public/media/illustrative/corporate/corporateGala.jpg";
import ctaBackdropImg from "@/public/media/illustrative/ambience/ctaBackdrop.jpg";
import destinationArchImg from "@/public/media/illustrative/destination/destinationArch.jpg";
import destinationBanquetImg from "@/public/media/illustrative/destination/destinationBanquet.jpg";
import destinationGardenImg from "@/public/media/illustrative/destination/destinationGarden.jpg";
import destinationSunsetImg from "@/public/media/illustrative/destination/destinationSunset.jpg";
import destinationVinesImg from "@/public/media/illustrative/destination/destinationVines.jpg";
import djBoothImg from "@/public/media/illustrative/dj/djBooth.jpg";
import djDancefloorImg from "@/public/media/illustrative/dj/djDancefloor.jpg";
import djLightsImg from "@/public/media/illustrative/dj/djLights.jpg";
import djStageImg from "@/public/media/illustrative/dj/djStage.jpg";
import engagementBouquetImg from "@/public/media/illustrative/engagement/engagementBouquet.jpg";
import engagementExchangeImg from "@/public/media/illustrative/engagement/engagementExchange.jpg";
import engagementFloralWallImg from "@/public/media/illustrative/engagement/engagementFloralWall.jpg";
import engagementHandsImg from "@/public/media/illustrative/engagement/engagementHands.jpg";
import engagementRingImg from "@/public/media/illustrative/engagement/engagementRing.jpg";
import engagementStageImg from "@/public/media/illustrative/engagement/engagementStage.jpg";
import entertainmentConcertImg from "@/public/media/illustrative/entertainment/entertainmentConcert.jpg";
import entertainmentCrowdImg from "@/public/media/illustrative/entertainment/entertainmentCrowd.jpg";
import entertainmentStageLightsImg from "@/public/media/illustrative/entertainment/entertainmentStageLights.jpg";
import haldiCanopyImg from "@/public/media/illustrative/haldi/haldiCanopy.jpg";
import haldiMandapImg from "@/public/media/illustrative/haldi/haldiMandap.jpg";
import haldiMarigoldImg from "@/public/media/illustrative/haldi/haldiMarigold.jpg";
import launchHazeImg from "@/public/media/illustrative/launch/launchHaze.jpg";
import launchSpotlightImg from "@/public/media/illustrative/launch/launchSpotlight.jpg";
import menuFeatureImg from "@/public/media/illustrative/ambience/menuFeature.jpg";
import preweddingHennaImg from "@/public/media/illustrative/pre-wedding/preweddingHenna.jpg";
import preweddingMehendiImg from "@/public/media/illustrative/pre-wedding/preweddingMehendi.jpg";
import privateCandelabraImg from "@/public/media/illustrative/private/privateCandelabra.jpg";
import privateCandlelightImg from "@/public/media/illustrative/private/privateCandlelight.jpg";
import privateCandlesImg from "@/public/media/illustrative/private/privateCandles.jpg";
import specialFireworksImg from "@/public/media/illustrative/special/specialFireworks.jpg";
import specialFountainsImg from "@/public/media/illustrative/special/specialFountains.jpg";
import specialLightTunnelImg from "@/public/media/illustrative/special/specialLightTunnel.jpg";
import specialSparklersImg from "@/public/media/illustrative/special/specialSparklers.jpg";
import fireworksFilmPosterImg from "@/public/media/illustrative/video/underwater-fireworks-poster.jpg";
import fireworksFilmPoster2Img from "@/public/media/illustrative/video/underwater-fireworks-poster-2.jpg";
import fireworksFilmPoster3Img from "@/public/media/illustrative/video/underwater-fireworks-poster-3.jpg";
import venuePalaceHallImg from "@/public/media/illustrative/venues/venuePalaceHall.jpg";
import weddingFloralArchImg from "@/public/media/illustrative/weddings/weddingFloralArch.jpg";
import weddingGardenNightImg from "@/public/media/illustrative/weddings/weddingGardenNight.jpg";
import weddingHallLightsImg from "@/public/media/illustrative/weddings/weddingHallLights.jpg";

const own = (src: Media["src"], file: string, alt: string): Media => ({ src, file, alt, origin: "grandlia" });
const stock = (src: Media["src"], file: string, alt: string, creator: string, source: string, license: string, url: string): Media => ({
  src,
  file,
  alt,
  origin: "illustrative",
  credit: { creator, source, license, url },
});

export const media = {
  unveilingVenue: own(unveilingVenue, "media/grandlia/unveiling-venue.jpg", "The Grandlia sign on a timber easel before a white heritage palace, with a red carpet and champagne satin at its feet"),
  unveilingDrape: own(unveilingDrape, "media/grandlia/unveiling-drape.jpg", "Champagne satin falling from the newly revealed Grandlia sign, set on an easel beneath palm trees"),
  unveilingGuests: own(unveilingGuests, "media/grandlia/unveiling-guests.jpg", "Guests standing on the red carpet beside the unveiled Grandlia sign in front of the palace"),
  unveilingMoment: own(unveilingMoment, "media/grandlia/unveiling-moment.jpg", "Guests gathered around the Grandlia sign moments after the satin drape was lowered"),
  birthdayBalloons: stock(birthdayBalloonsImg, "media/illustrative/birthday/birthdayBalloons.jpg", "Pastel balloons gathered on a lawn for a garden party", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5905437/photo-image-new-year-public-domain-birthday"),
  birthdayCake: stock(birthdayCakeImg, "media/illustrative/birthday/birthdayCake.jpg", "A birthday cake with a sculpted elephant and gold balloons before a floral wall", "Amit Dholiya", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/725692ec00/"),
  birthdayGold: stock(birthdayGoldImg, "media/illustrative/birthday/birthdayGold.jpg", "Pearl-white and gold balloons clustered together", "Manjil Aryal", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/613695b961/"),
  birthdaySoft: stock(birthdaySoftImg, "media/illustrative/birthday/birthdaySoft.jpg", "Soft white balloons floating in pale light", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5919834/photo-image-new-year-public-domain-birthday"),
  birthdayTable: stock(birthdayTableImg, "media/illustrative/birthday/birthdayTable.jpg", "A macaron-wrapped celebration cake crowned with candles and berries", "priyawurm", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/69963ef014/"),
  corporateAuditorium: stock(corporateAuditoriumImg, "media/illustrative/corporate/corporateAuditorium.jpg", "An auditorium set for a presentation with a screen and lectern", "Nilo Velez", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/5176786995/"),
  corporateBallroom: stock(corporateBallroomImg, "media/illustrative/corporate/corporateBallroom.jpg", "Crystal chandeliers in a coffered ballroom ceiling", "KafleG", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/4396318310/"),
  corporateConference: stock(corporateConferenceImg, "media/illustrative/corporate/corporateConference.jpg", "An audience in a warmly lit auditorium", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/3283156/free-photo-image-conference-theater-debate"),
  corporateDinner: stock(corporateDinnerImg, "media/illustrative/corporate/corporateDinner.jpg", "Rows of champagne flutes ready for a reception", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5945144/free-public-domain-cc0-photo"),
  corporateGala: stock(corporateGalaImg, "media/illustrative/corporate/corporateGala.jpg", "A ballroom set for a gala dinner with round tables and a stage screen", "usbotschaftberlin", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/8733482/gala-dinner-public-domain-image-from-flickr"),
  ctaBackdrop: stock(ctaBackdropImg, "media/illustrative/ambience/ctaBackdrop.jpg", "A canopy of warm fairy lights over a walkway", "Nilo Velez", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/109675adfb/"),
  destinationArch: stock(destinationArchImg, "media/illustrative/destination/destinationArch.jpg", "A draped wooden ceremony arch on a beach facing the sea", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5964305/free-public-domain-cc0-photo"),
  destinationBanquet: stock(destinationBanquetImg, "media/illustrative/destination/destinationBanquet.jpg", "A beachside banquet table under a canopy of pink and white flowers", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5960531/free-public-domain-cc0-photo"),
  destinationGarden: stock(destinationGardenImg, "media/illustrative/destination/destinationGarden.jpg", "An open-air floral mandap with hanging garlands on a manicured lawn", "Hitendra Chopda", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/606614e8f0/"),
  destinationSunset: stock(destinationSunsetImg, "media/illustrative/destination/destinationSunset.jpg", "A beach at golden hour, the sun setting over the sea and distant hills", "Dominik Schilling", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/36165b63ea/"),
  destinationVines: stock(destinationVinesImg, "media/illustrative/destination/destinationVines.jpg", "Long dinner tables in pink linen beneath a canopy of vines", "pingjarupat", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/256693d10a/"),
  djBooth: stock(djBoothImg, "media/illustrative/dj/djBooth.jpg", "A DJ performing to an outdoor crowd beneath festoon lights", "Sharankrishna VP", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/53657a82d9/"),
  djDancefloor: stock(djDancefloorImg, "media/illustrative/dj/djDancefloor.jpg", "A DJ in a cloud of coloured smoke at a night event", "Sharankrishna VP", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/830657a83b/"),
  djLights: stock(djLightsImg, "media/illustrative/dj/djLights.jpg", "Hands on a DJ controller lit in blue", "Nilo Velez", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/235663a264/"),
  djStage: stock(djStageImg, "media/illustrative/dj/djStage.jpg", "Light beams fanning out over a stage in violet and blue", "Josh Pollock", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/9676222e25/"),
  engagementBouquet: stock(engagementBouquetImg, "media/illustrative/engagement/engagementBouquet.jpg", "Hands holding a bouquet of blush roses against a white gown", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5949469/free-public-domain-cc0-photo"),
  engagementExchange: stock(engagementExchangeImg, "media/illustrative/engagement/engagementExchange.jpg", "A ring exchange between hennaed hands adorned with red bangles", "Anis", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/56165bf08a/"),
  engagementFloralWall: stock(engagementFloralWallImg, "media/illustrative/engagement/engagementFloralWall.jpg", "A floral backdrop with fairy lights and a velvet sofa", "Ajith R N", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/1865729591/"),
  engagementHands: stock(engagementHandsImg, "media/illustrative/engagement/engagementHands.jpg", "A bride's hand adorned with a jewelled hand ornament", "Sharankrishna VP", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/619654b85a/"),
  engagementRing: stock(engagementRingImg, "media/illustrative/engagement/engagementRing.jpg", "An engagement ring resting in a red rose", "Sam Alderson", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/6986620f05/"),
  engagementStage: stock(engagementStageImg, "media/illustrative/engagement/engagementStage.jpg", "A gilded loveseat framed by a floral ring and tall candles", "Sharankrishna VP", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/752655753a/"),
  entertainmentConcert: stock(entertainmentConcertImg, "media/illustrative/entertainment/entertainmentConcert.jpg", "A large stage with glowing LED screens before a packed arena", "Michael Burridge", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/63461fd3bb/"),
  entertainmentCrowd: stock(entertainmentCrowdImg, "media/illustrative/entertainment/entertainmentCrowd.jpg", "Green and blue lasers sweeping over a concert stage", "Josh Pollock", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/45261ff34c/"),
  entertainmentStageLights: stock(entertainmentStageLightsImg, "media/illustrative/entertainment/entertainmentStageLights.jpg", "A drum kit framed by warm stage lamps", "diaz827", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/6566a9f01d/"),
  haldiCanopy: stock(haldiCanopyImg, "media/illustrative/haldi/haldiCanopy.jpg", "An outdoor mandap beneath a canopy of saffron, yellow and red fabric", "Makarand Mane", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/21265cdae9/"),
  haldiMandap: stock(haldiMandapImg, "media/illustrative/haldi/haldiMandap.jpg", "A ceremonial mandap draped in pink and saffron fabric", "Makarand Mane", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/25065bfd5a/"),
  haldiMarigold: stock(haldiMarigoldImg, "media/illustrative/haldi/haldiMarigold.jpg", "Close-up of a bright orange marigold", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/6037625/photo-image-background-flower-public-domain"),
  launchHaze: stock(launchHazeImg, "media/illustrative/launch/launchHaze.jpg", "A single beam of light cutting through haze toward a raised hand", "Elsa Tapia", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/9426a217db/"),
  launchSpotlight: stock(launchSpotlightImg, "media/illustrative/launch/launchSpotlight.jpg", "Beams of light crossing a darkened hall above an audience", "Michael Burridge", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/2361fd426c/"),
  menuFeature: stock(menuFeatureImg, "media/illustrative/ambience/menuFeature.jpg", "A curtain of warm fairy lights cascading through a tree", "iruiz90693", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/6656adafb8/"),
  preweddingHenna: stock(preweddingHennaImg, "media/illustrative/pre-wedding/preweddingHenna.jpg", "A bride's hands with intricate mehendi, red bangles and jewellery", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/6039732/photo-image-public-domain-hand-celebration"),
  preweddingMehendi: stock(preweddingMehendiImg, "media/illustrative/pre-wedding/preweddingMehendi.jpg", "An artist applying mehendi to a guest's hand", "Bibek KC", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/416a11c7f0/"),
  privateCandelabra: stock(privateCandelabraImg, "media/illustrative/private/privateCandelabra.jpg", "A gilded crystal candelabra on a marble surface", "Fiza Adil", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/7266a33b9e/"),
  privateCandlelight: stock(privateCandlelightImg, "media/illustrative/private/privateCandlelight.jpg", "Two glass tealights glowing on a warm wooden table", "Roy Tanck", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/718636f685/"),
  privateCandles: stock(privateCandlesImg, "media/illustrative/private/privateCandles.jpg", "A long candlelit dinner table in a darkened room", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/5975657/bless-all"),
  specialFireworks: stock(specialFireworksImg, "media/illustrative/special/specialFireworks.jpg", "Golden fireworks bursting across the night sky", "Aaron Jorbin", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/536689575c/"),
  specialFountains: stock(specialFountainsImg, "media/illustrative/special/specialFountains.jpg", "A fountain of sparks rising into the night", "arisepeter", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/42365be422/"),
  specialLightTunnel: stock(specialLightTunnelImg, "media/illustrative/special/specialLightTunnel.jpg", "A tunnel of fairy lights over a red carpet entrance at night", "bezils", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/859694919e/"),
  /** Poster frame of the illustrative highlight film (same source and licence as the film). */
  fireworksFilmPoster: stock(fireworksFilmPosterImg, "media/illustrative/video/underwater-fireworks-poster.jpg", "Golden fireworks bursting low over the sea at night, watched by a crowd on the shore", "Yoshi Canopus", "wikimedia", "CC0 1.0", "https://commons.wikimedia.org/wiki/File:Kamakura_underwater_fireworks_2.webm"),
  /** Two more frames of the same film, so the video-testimonial layout previews are not three identical thumbnails. */
  fireworksFilmPoster2: stock(fireworksFilmPoster2Img, "media/illustrative/video/underwater-fireworks-poster-2.jpg", "A red firework bursting over the sea at night, watched by a crowd on the shore", "Yoshi Canopus", "wikimedia", "CC0 1.0", "https://commons.wikimedia.org/wiki/File:Kamakura_underwater_fireworks_2.webm"),
  fireworksFilmPoster3: stock(fireworksFilmPoster3Img, "media/illustrative/video/underwater-fireworks-poster-3.jpg", "A wide golden firework fanning out over the sea, smoke drifting behind it", "Yoshi Canopus", "wikimedia", "CC0 1.0", "https://commons.wikimedia.org/wiki/File:Kamakura_underwater_fireworks_2.webm"),
  specialSparklers: stock(specialSparklersImg, "media/illustrative/special/specialSparklers.jpg", "A hand holding a bright sparkler in the dark", "mdburnette", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/45362040ee/"),
  venuePalaceHall: stock(venuePalaceHallImg, "media/illustrative/venues/venuePalaceHall.jpg", "A grand hall with an ornate ceiling, arched windows and chandeliers", "Chetan Prajapati", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/9865c3f579/"),
  weddingFloralArch: stock(weddingFloralArchImg, "media/illustrative/weddings/weddingFloralArch.jpg", "A wedding stage with a floral arch, tufted sofa and soft white drapes", "Sharankrishna VP", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/7256540432/"),
  weddingGardenNight: stock(weddingGardenNightImg, "media/illustrative/weddings/weddingGardenNight.jpg", "Garden trees strung with warm lights for an evening celebration", "Alina Kakshapati", "wordpress", "CC0 1.0", "https://wordpress.org/photos/photo/25668cbcad/"),
  weddingHallLights: stock(weddingHallLightsImg, "media/illustrative/weddings/weddingHallLights.jpg", "A timber-beamed reception hall with long tables beneath warm string lights", "Unknown", "rawpixel", "CC0 1.0", "https://www.rawpixel.com/image/3283656/free-photo-image-wedding-ballroom-room"),

} satisfies Record<string, Media>;

// Focal point where a centred crop would lose the subject: the floral arch sits high in the frame.
media.weddingFloralArch.position = "50% 28%";
