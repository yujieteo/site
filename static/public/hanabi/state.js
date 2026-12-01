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
        "Each clue narrows one slot in every other hand. Use the marked recipient and clue type. The rank or colour you choose still marks all matches. This agreement replaces play signals and five-save clues.",
    ],
    [
        "relay",
        "Two-play relay (3–5 players)",
        "Clue two seats ahead. The next player plays the slot given by the number or colour (red 1, yellow 2, green 3, blue 4, white 5). Then the recipient plays their rightmost match. Rank-5 clues stay available for saves.",
    ],
    [
        "single",
        "Play a single touched card",
        "A clue touching one card in the next hand asks for an immediate play.",
    ],
    [
        "newest",
        "Play the newest match",
        "When a clue touches several cards in the next hand, play the rightmost match now. The others keep their clue for later. For example, red on slots 2 and 4 asks for slot 4. The five-save agreement takes priority.",
    ],
    [
        "risk",
        "Take a calculated play",
        "With at least two fuses, bots may play at estimated odds of 80% or better when no certain play or immediate play clue is available.",
    ],
    [
        "fives",
        "Protect reachable fives",
        "Protect a reachable five before its holder acts. With an intervening teammate and the last clue still available, a certain scoring play may go first. A rank-5 clue means keep. Play it when ready.",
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
    best: "Strongest estimated move",
    gentle: "Practice · up to 0.5 points",
    loose: "Practice · up to 1.5 points",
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
