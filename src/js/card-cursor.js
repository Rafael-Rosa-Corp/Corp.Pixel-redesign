// CURSOR DOS TRABALHOS
// Sobre a imagem de um trabalho, o cursor vira uma etiqueta: [ VER CASE ] ou [ ABRIR SITE ↗ ].
// Só com mouse; no toque o card abre normalmente.
import { gsap } from 'gsap';

const LABELS = { case: 'Ver case', external: 'Abrir site' };
const FOLLOW = { duration: 0.35, ease: 'power3.out' };

export function initCardCursor({ finePointer, reduceMotion }) {
  if (!finePointer) return;

  const cursor = document.querySelector('.card-cursor');
  const section = document.querySelector('.works');
  if (!cursor || !section) return;

  const word = cursor.querySelector('.card-cursor__word');
  const medias = [...section.querySelectorAll('.work-card__media')];
  if (!medias.length) return;

  cursor.classList.add('is-on');
  section.classList.add('has-card-cursor');

  // Com movimento reduzido, a etiqueta fica colada no mouse (sem atraso)
  const duration = reduceMotion ? 0 : FOLLOW.duration;
  const moveX = gsap.quickTo(cursor, 'x', { duration, ease: FOLLOW.ease });
  const moveY = gsap.quickTo(cursor, 'y', { duration, ease: FOLLOW.ease });

  const onMove = (event) => {
    moveX(event.clientX);
    moveY(event.clientY);
  };

  const onEnter = (event) => {
    const link = event.currentTarget.closest('.work-card__link');
    const external = link?.target === '_blank';
    word.textContent = external ? LABELS.external : LABELS.case;
    cursor.classList.toggle('is-external', external);
    // nasce onde o mouse está (não vem voando do card anterior)
    moveX(event.clientX, event.clientX);
    moveY(event.clientY, event.clientY);
    cursor.classList.add('is-visible');
  };

  const onLeave = () => cursor.classList.remove('is-visible');

  window.addEventListener('pointermove', onMove, { passive: true });
  medias.forEach((media) => {
    media.addEventListener('pointerenter', onEnter);
    media.addEventListener('pointerleave', onLeave);
  });

  return () => {
    window.removeEventListener('pointermove', onMove);
    medias.forEach((media) => {
      media.removeEventListener('pointerenter', onEnter);
      media.removeEventListener('pointerleave', onLeave);
    });
    gsap.killTweensOf(cursor);
    gsap.set(cursor, { clearProps: 'transform' });
    cursor.classList.remove('is-on', 'is-visible', 'is-external');
    section.classList.remove('has-card-cursor');
  };
}
