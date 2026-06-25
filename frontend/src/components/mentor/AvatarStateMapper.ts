export interface AvatarStateConfig {
  image: string;
  animationVariant: 'idle' | 'pulse' | 'bounce' | 'shake' | 'float';
  accentColor: string;
}

export const AvatarStateMapper: Record<string, AvatarStateConfig> = {
  NORMAL: {
    image: '/assets/avatars/avatar_NORMAL.png',
    animationVariant: 'idle',
    accentColor: 'text-primary'
  },
  THINKING: {
    image: '/assets/avatars/avatar_THINKING.png',
    animationVariant: 'float',
    accentColor: 'text-purpleAccent'
  },
  EXPLAINING: {
    image: '/assets/avatars/avatar_EXPLAINING.png',
    animationVariant: 'pulse',
    accentColor: 'text-primary'
  },
  MOTIVATING: {
    image: '/assets/avatars/avatar_MOTIVATING.png',
    animationVariant: 'float',
    accentColor: 'text-amberWarning'
  },
  CELEBRATING: {
    image: '/assets/avatars/avatar_CELEBRATING.png',
    animationVariant: 'bounce',
    accentColor: 'text-emeraldSuccess'
  },
  CONCERNED: {
    image: '/assets/avatars/avatar_CONCERNED.png',
    animationVariant: 'shake',
    accentColor: 'text-destructive'
  }
};
