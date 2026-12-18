import './style.css'
import heroImg from './assets/hero.png'
import typescriptLogo from './assets/typescript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.ts'
import imageofpurgatoryinjventoryLogo from './assets/imageofpurgatoryinjventory.png'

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
  <div>
    <h1>Kirk A. Cutchin</h1>
    <p>Freelance programmer/Student</p>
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

  <article class="Project-section">
    <h3 class="project-header">Link to my resume</h3>

    <div class="project-body">
      <div class="project-text">
        <p>My resume</p>
      </div>
      <div class="project-image">
        <img src="${imageofpurgatoryinjventoryLogo}" alt="ok" width="160" height="160"/>
      </div>
    </div>
  
  </article>
</div>

<div class="basic-section">
  <h2 class="minor-headers">Projects()</h2>

  <article class="Project-section">
    <h3 class="project-header">Unreal Engine Game</h3>

    <div class="project-body">
      <div class="project-text">
        <p>This section will be for my project I am currently working on </p>
      </div>
      <div class="project-image">
        <img src="${imageofpurgatoryinjventoryLogo}" alt="TheGame" width="160" height="160"/>
      </div>
    </div>
    <div class="project-languages">
      <span class="tag">C++</span>
      <span class="tag">something bro</span>
      <span class="tag">Linux</span>
    </div>
  
  </article>
</div>

<div class="basic-section">
  <h2 class="minor-headers">Work()</h2>

  <article class="Project-section">
    <h3 class="project-header">nothing yet</h3>

    <div class="project-body">
      <div class="project-text">
        <p>This section will be for my work or contributions I have made on GitHub </p>
      </div>
      <div class="project-image">
        <img src="${imageofpurgatoryinjventoryLogo}" alt="TheGame" width="160" height="160"/>
      </div>
    </div>
    <div class="project-languages">
      <span class="tag">Nothing yet</span>
    </div>
  
  </article>
</div>


<div class="basic-section">
  <h3 class="project-header">Contact me on GitHub</h3>
</div>

<div class="ticks"></div>
<section id="spacer"></section>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
