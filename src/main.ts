import './style.css'
import heroImg from './assets/hero.png'
import typescriptLogo from './assets/typescript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.ts'

interface Section {
  title: string;
  description: string;
  imageUrl: string;
  codelanguage: string[];
}

const myProjectSections: Section[] = [ 
  {
  title: "Unreal engine game",
  description: "A 3D game inside unreal engine with interactable object and save system",
  imageUrl: "https://www.youtube.com/watch?v=bV0NnQ7P4nU",
  codelanguage: ["C++","Unreal Blueprints", "HLSL"]
},
{
  title: "Unreal engine game",
  description: "A 3D game inside unreal engine with interactable object and save system",
  imageUrl: "https://www.youtube.com/watch?v=bV0NnQ7P4nU",
  codelanguage: ["C++","Unreal Blueprints", "HLSL"]

}
];
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${typescriptLogo}" class="framework" alt="TypeScript logo"/>
    <img src="${viteLogo}" class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>Kirk A. Cutchin</h1>
    <p>Freelance programmer</p>
  </div>
  
  <div class="button-row">
    <button id="resume" type="button"class="work">DownloadResume</button>
    <button id="projects" type="button"class="work">Projects</button>
    <button id="work" type="button" class="work">Work</button>
  </div>
</section>

<div class="ticks"></div>

<div class="basic-section">
  <h2 class="minor-headers">Projects()</h2>

  <article class="Project-section">
    <h3 class="project-header">Unreal Engine Game</h3>

    <div class="project-body">
      <div class="project-text">
        <p>A 3D Game made in unreal engine utilizing C++ and Unreal Engine. I implemented proper file structure as all as OOP best practices.
        Includes functional and modular save system that stores player, level, and world information in a string format. Includes modular and scalable farming 
        system that allows the player to strategicly choose what plants need to be planted first in order to beat the level. The game aint even done yet but I should be releasing is soon
        so I'll just put it up here.</p>
      </div>
      <div class="project-image">
        <img src="https://cdn2.unrealengine.com/unreal-engine-5-2-header-1920x1080-89c409500751.jpg?resize=1&w=1920" alt="TheGame" width="160" height="160"/>
      </div>
    </div>
    <div class="project-languages">
      <span class="tag">C++</span>
      <span class="tag">Blueprints</span>
      <span class="tag">Unreal Engine</span>
    </div>
  
  </article>
</div>

<div class="basic-section">
  <h2 class="minor-headers">Resume()</h2>
  <p>hello I am a p inside a div</p>
</div>

<div class="basic-section">
  <h2 class="minor-headers">Work()</h2>
  <p>hello I am a p inside a div</p>
</div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${viteLogo}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://www.typescriptlang.org" target="_blank">
          <img class="button-icon" src="${typescriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
