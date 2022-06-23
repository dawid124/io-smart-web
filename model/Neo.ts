export enum AnimationId {
    "STATIC" = 0,
    "BLINK" = 1,
    "BREATH" = 2,
    "COLOR WIPE" = 3,
    "COLOR WIPE INV" = 4,
    "COLOR WIPE REV" = 5,
    "COLOR WIPE REV INV" = 6,
    "COLOR WIPE RANDOM" = 7,
    "RANDOM COLOR" = 8,
    "SINGLE DYNAMIC" = 9,
    "MULTI DYNAMIC" = 10,
    "RAINBOW" = 11,
    "RAINBOW CYCLE" = 12,
    "SCAN" = 13,
    "DUAL SCAN" = 14,
    "FADE" = 15,
    "THEATER CHASE" = 16,
    "THEATER CHASE RAINBOW" = 17,
    "RUNNING LIGHTS" = 18,
    "TWINKLE" = 19,
    "TWINKLE RANDOM" = 20,
    "TWINKLE FADE" = 21,
    "TWINKLE FADE RANDOM" = 22,
    "SPARKLE" = 23,
    "FLASH SPARKLE" = 24,
    "HYPER SPARKLE" = 25,
    "STROBE" = 26,
    "STROBE RAINBOW" = 27,
    "MULTI STROBE" = 28,
    "BLINK RAINBOW" = 29,
    "CHASE WHITE" = 30,
    "CHASE COLOR" = 31,
    "CHASE RANDOM" = 32,
    "CHASE RAINBOW" = 33,
    "CHASE FLASH" = 34,
    "CHASE FLASH RANDOM" = 35,
    "CHASE RAINBOW WHITE" = 36,
    "CHASE BLACKOUT" = 37,
    "CHASE BLACKOUT RAINBOW" = 38,
    "COLOR SWEEP RANDOM" = 39,
    "RUNNING COLOR" = 40,
    "RUNNING RED BLUE" = 41,
    "RUNNING RANDOM" = 42,
    "LARSON SCANNER" = 43,
    "COMET" = 44,
    "FIREWORKS" = 45,
    "FIREWORKS RANDOM" = 46,
    "MERRY CHRISTMAS" = 47,
    "FIRE FLICKER" = 48,
    "FIRE FLICKER SOFT" = 49,
    "FIRE FLICKER INTENSE" = 50,
    "CIRCUS COMBUSTUS" = 51,
    "HALLOWEEN" = 52,
    "BICOLOR CHASE" = 53,
    "TRICOLOR CHASE" = 54,
    "TWINKLEFOX" = 55,
    "RAIN" = 56,
}

interface IAnimation {
    id: string,
    label: string
}

export const AnimationList: IAnimation[] = [];
export const AnimationIdList = () => {
    const keys = Object.keys(AnimationId).filter((x) => Number.isNaN(Number(x)));
    for (const animation in keys) {
        AnimationList.push({id: animation, label: AnimationId[animation]})
    }
}

AnimationIdList();


