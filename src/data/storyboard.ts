/**
 * An illustrative sample written for this portfolio.
 * It is not the production storyboard for the Room 305 experience.
 */
export type SketchName = "door" | "room" | "decision";

export type StoryboardScene = {
  title: string;
  sketch: SketchName;
  purpose: string;
  visual: string;
  narration: string;
  learnerAction: string;
  interaction: string;
  feedback: string;
  note: string;
};

export const storyboard = {
  title: "Storyboard Sample: Room 305",
  label: "Illustrative storyboard sample",
  introduction:
    "Three scenes, planned before development. The setting is the fictional Grand Aurelia Hotel.",
  disclaimer:
    "Created for this portfolio to show how I plan scenes. It is not the original production storyboard.",
  projectSlug: "room-305",
  scenes: [
    {
      title: "At the door",
      sketch: "door",
      purpose: "Set the goal before the first decision.",
      visual:
        "Hotel corridor. Door 305 is closed. A housekeeping trolley waits beside it.",
      narration:
        "“Room 305 has a new guest arriving today. Is it ready? You decide.”",
      learnerAction: "Choose how to enter the room.",
      interaction: "Knock and announce, or walk straight in.",
      feedback:
        "Knock: the inspection begins. Walk in: a guest is still packing. Step back and try again.",
      note: "Both choices are labelled buttons. Narration has captions.",
    },
    {
      title: "Look closer",
      sketch: "room",
      purpose: "Notice what a guest would notice.",
      visual:
        "Wide view of the room. Bed, lamp, window and desk can each be inspected.",
      narration:
        "On screen: “Check each area. Flag anything that isn’t guest-ready.”",
      learnerAction: "Inspect four areas and judge each one.",
      interaction: "Mark each area “Ready” or “Needs attention”.",
      feedback:
        "Each answer reveals the standard behind it. Missed issues stay open for a second look.",
      note: "Every hotspot works by keyboard and also appears in a text list.",
    },
    {
      title: "Ready or not?",
      sketch: "decision",
      purpose: "Make a judgement and see its consequence.",
      visual:
        "The bedside lamp is dark. The room checklist sits beside it, one item unticked.",
      narration:
        "“The guest is in the lobby. The lamp still isn’t working. What now?”",
      learnerAction: "Choose a response and confirm it.",
      interaction: "Release the room, or report the fault and hold the room.",
      feedback:
        "Release: the guest calls reception about the lamp. Hold: it is fixed, then the room is released.",
      note: "Urgency comes from the story. There is no countdown to beat.",
    },
  ] satisfies StoryboardScene[] as StoryboardScene[],
};
