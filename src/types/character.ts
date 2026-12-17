export type CharacterId = 'vasu' | 'riddhi' | 'couple';

/**
 * Recurring illustrated character animation states across
 * the Blooming Together (Vasu Weds Riddhi) invitation.
 */
export type CharacterAnimationState =
  | 'blinking'
  | 'smiling'
  | 'waving'
  | 'walkingTogether'
  | 'dancing'
  | 'holdingHands'
  | 'mandapFinale';

export interface CharacterAssetManifest {
  readonly characterId: CharacterId;
  readonly displayName: string;
  readonly outfitTheme: string;
  /** Path to character illustration asset */
  readonly assetSrc: string | null;
  /** Supported animation states for this character */
  readonly supportedStates: readonly CharacterAnimationState[];
}
