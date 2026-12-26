import { Show } from 'solid-js';
import { StarFour } from './icons';

export default function SectionHeader(props) {
  return (
    <div class={`scene-head ${props.class ?? ''}`} data-reveal-group>
      <div class="scene-kicker" data-reveal>
        <StarFour class="scene-kicker-star" />
        <span>{props.kicker}</span>
      </div>
      <h2 id={props.id} class="scene-title" data-reveal>
        <span class="scene-title-line">{props.titleA}</span>
        <span class="scene-title-line scene-title-em serif-gradient">{props.titleEm}</span>
      </h2>
      <Show when={props.lead}>
        <p class="scene-lead" data-reveal>
          {props.lead}
        </p>
      </Show>
      {props.children}
    </div>
  );
}
