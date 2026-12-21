import { ENEMIES, type EnemyId } from './enemies';
import { ENCOUNTER_SCENE, SceneImage } from './scenes';

const cls = 'h-full w-full object-cover';

export const PlayerPortrait = () => (
  <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/asU8vuBV8LA6bGqgvrw3we/img_jTdOtQlDFtzWDtKA.jpg" alt="Merlin's Apprentice" className={cls} draggable={false} />
);

export const ChestArt = () => (
  <img src="https://images.fillout.com/962096/myr7im9ire/generated-images/mgZQcZbTsDFfr3zzLDNAkB/img_yKSDB4dPcQxL64jL.jpg" alt="Merlin's Chest" className="h-full w-full rounded-full object-cover [mask-image:radial-gradient(circle,black_45%,transparent_70%)]" draggable={false} />
);

/** Painted enemy portraits. Enemies not yet painted show a sigil over their act's scenery. */
export const ENEMY_ART: Partial<Record<EnemyId, string>> = {
  skeleton: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/9JMkbDX6NyPXpBHadwr4Yh/img_GargxIZSab_0SQp6.jpg',
  ratswarm: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/fWcdjEwrUSitQw5UqwrSdL/img_dBNX-VbqpcrUTe27.jpg',
  graverobber: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/k5TMWHazDAqyLPhw8W64hu/img_hFjjx0qWb6-vC6cG.jpg',
  banshee: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/6NeJYEcTsoJPrDQxiXXGGn/img_Dg7H7fK1zxGBy-9t.jpg',
  plaguebearer: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/xjAXTNCVSpXWs29t8NQCK1/img_WrpNu1YXfUr1dYuX.jpg',
  bonegolem: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/kGffAeNFFK1FfQsEDNGuPK/img_wWIc65nQ5fqmRu8v.jpg',
  wraith: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/9iMU2T5YqYZtZMbWciEGmJ/img_sLa91hB175lpy55V.jpg',
  acolyte: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/fiW4eC2XGSqc8b1QthE76M/img_DjW3heJ1NHyj9933.jpg',
  ghoulhound: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/rauLz7WWPoVvxUhzV2MZZe/img_VOMww0B4T8agFxGz.jpg',
  tombspider: 'https://images.fillout.com/962134/9i7je7e7qy/generated-images/hv96BGisR6P37HM9igyv4A/img_4S7d6UM0geJw3Q3S.jpg',
  ghoul: 'https://images.fillout.com/962096/myr7im9ire/generated-images/buj2apKWpGdZmtGuXnPbBi/img_vgEPurba0RF5JsjN.jpg',
  witch: 'https://images.fillout.com/962096/myr7im9ire/generated-images/4rAZR2dixiz24YervRyHCz/img_mVuCbsEmyWfrubqB.jpg',
  lich: 'https://images.fillout.com/962096/myr7im9ire/generated-images/nr3gAWEJ2P33EK23HKM2BX/img_RbVVmcv_xw3zTwnC.jpg',
};

export function EnemyPortrait({ id }: { id: EnemyId }) {
  const url = ENEMY_ART[id];
  const def = ENEMIES[id];
  if (url) return <img src={url} alt={def?.name ?? ''} className={cls} draggable={false} />;
  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      <SceneImage scene={ENCOUNTER_SCENE[def?.act ?? 0]} className="scale-150 opacity-60 blur-[1px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,240,255,0.25),rgba(0,0,0,0.85)_70%)]" />
      <div className="absolute inset-0 grid place-items-center font-display text-[2.2em] font-black text-accent" style={{ textShadow: '0 0 18px #00f0ff' }}>
        {def?.name.replace(/^The /, '').charAt(0)}
      </div>
    </div>
  );
}
