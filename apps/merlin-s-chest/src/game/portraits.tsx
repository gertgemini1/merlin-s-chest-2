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
export const ENEMY_ART: Record<EnemyId, string> = {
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
