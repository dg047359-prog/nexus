/**
 * Which part of the phone's Bots section is on screen.
 * `loading` while the list loads, `off` when this Gateway does not serve bots, `list` for the bot list
 * (or the notice when it failed), `chat` for one bot's chat, and `new` for the New bot form.
 */
export type BotView =
  | { kind: "loading" }
  | { kind: "off" }
  | { kind: "list"; failed: boolean }
  | { kind: "chat"; id: string; composer: boolean }
  | { kind: "new" };

export type CloseStep = "new" | "chat" | "back";

/** What Back does: leave the New bot form, leave a bot's chat for the list, or leave Bots. */
export function closeStep(view: BotView): CloseStep {
  const steps: readonly { step: CloseStep; when: boolean }[] = [
    { step: "new", when: view.kind === "new" },
    { step: "chat", when: view.kind === "chat" },
  ];
  return steps.find((item) => item.when)?.step ?? "back";
}
