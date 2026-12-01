export function who(p) {
    return botSeat(p)
        ? ["Alex", "Alex", "Bea", "Chen", "Dara"][p]
        : game.humanCount === 1
            ? "You"
            : "Player " + (p + 1);
}
export const ruleOptions = [
    [
        "coded",
        "Shared information code",
        "The recipient and clue type tell each teammate about one card. Your chosen rank or colour still marks every match. This code replaces play and save signals.",
    ],
    [
        "relay",
        "Two-play relay (3–5 players)",
        "Clue two seats ahead. The next player plays the numbered slot (red 1, yellow 2, green 3, blue 4, white 5). The recipient then plays their newest match. A five clue never starts a relay.",
    ],
    [
        "single",
        "Play the only match",
        "If a clue marks one card in the next hand, play it now.",
    ],
    [
        "newest",
        "Play the newest match",
        "If a clue marks several cards in the next hand, play the rightmost match. Red on slots 2 and 4 means play slot 4. Five saves take priority.",
    ],
    [
        "risk",
        "Allow an 80% play",
        "With at least two fuses left, bots may play at 80% odds or better if they lack a sure play or an immediate play clue.",
    ],
    [
        "fives",
        "Protect reachable fives",
        "A five clue means keep it until its four is built. Protect an unmarked five before its holder acts. A sure play can come first if another teammate can give the last clue in time.",
    ],
];
export function seatGuidelines(n, mode = game.strategyMode) {
    if (mode === "human") {
        return {
            human: true,
            coded: false,
            relay: false,
            single: false,
            newest: false,
            risk: false,
            fives: false,
        };
    }
    const coded = n >= 3;
    return {
        coded,
        relay: false,
        single: !coded,
        newest: !coded,
        risk: false,
        fives: !coded,
    };
}
export const levels = {
    best: "Highest estimated score",
    gentle: "Practice · within 0.5 points of best",
    loose: "Practice · within 1.5 points of best",
};
export function botSeat(p) {
    return p >= game.humanCount;
}
export const game = {
    s: { p: 0, h: [], d: [], t: [], k: 8, f: 3, last: -1 },
    log: [],
    sel: null,
    review: null,
    round: 0,
    notes: [],
    ended: false,
    possible: [],
    discards: [],
    pending: null,
    players: 3,
    local: false,
    curtain: false,
    humanCount: 1,
    literalPossible: [],
    strategyMode: "human",
    customGuidelines: false,
    rules: seatGuidelines(3, "human"),
    useSignal: true,
    lastSignal: null,
    relayTail: -1,
    cached: null,
    botLevel: "best",
    onlyMine: false,
    logSeat: 0,
    autoPicking: false,
    pickError: false,
    clueSeat: null,
    clueChoice: null,
    reviewAgreement: null,
};
