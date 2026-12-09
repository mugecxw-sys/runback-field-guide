import stagesFile from '@/public/data/slotbound-stages-1.0.4.json';

export type SlotboundStageWaveRow = {
  wave: string;
  type: 'normal' | 'judgement' | 'boss';
  roster: string;
};

export type SlotboundStageBoss = {
  wave: string;
  name: string;
  icon: string;
  stats: string;
  counter: string;
};

export type SlotboundStageThreat = {
  name: string;
  stats: string;
  counter: string;
};

export type SlotboundLaneBaitRow = {
  diff: string;
  wave: string;
  condition: string;
  result: string;
  tip: string;
};

export type SlotboundStageGuideData = {
  id: number;
  slug: string;
  name: string;
  endlessWeight: string;
  threatSummary: string;
  bosses: SlotboundStageBoss[];
  threats: SlotboundStageThreat[];
  laneBaiting?: SlotboundLaneBaitRow[];
  waves: {
    easy: SlotboundStageWaveRow[];
    normal: SlotboundStageWaveRow[];
    hard: SlotboundStageWaveRow[];
  };
};

export const slotboundStagesVersion = stagesFile.version;
export const slotboundStagesSteamBuild = stagesFile.steamBuild;
export const slotboundStageGuides: SlotboundStageGuideData[] =
  stagesFile.stages as SlotboundStageGuideData[];

export function getSlotboundStageGuide(
  slug: string,
): SlotboundStageGuideData | undefined {
  return slotboundStageGuides.find((s) => s.slug === slug);
}
