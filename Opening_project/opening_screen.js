//Hover on sprite show info
const sprites = document.querySelectorAll(".sprite");

sprites.forEach(function (sprite) {
    sprite.addEventListener("mouseenter", function(){
        sprite.classList.add("active");
    });

    sprite.addEventListener("mouseleave", function() {
        sprite.classList.remove("active");
    });
});

const page = document.getElementById("page");
const novel = document.getElementById("novel");
const startButton = document.getElementById("start-button");

const navTabs = document.querySelectorAll(".nav-tab");
const pages = document.querySelectorAll(".page");

let openPageId = null;

function closePage() {

    pages.forEach(function (page) {
        page.classList.remove("open");
    });

    navTabs.forEach(function (tab) {
        tab.classList.remove("selected");
    });

    openPageId = null;
}

navTabs.forEach(function (tab){
    tab.addEventListener("click", function (){
        const pageId = tab.id + "-page";

        if (openPageId == pageId){
            closePage();
            return;
        }

        closePage();
        document.getElementById(pageId).classList.add("open");
        tab.classList.add("selected");
        openPageId = pageId;
        
    });
});


// The next scene after you open the game lol please work pleaseeee
const sceneHeading = document.getElementById("scene-heading");
const characterImage = document.getElementById("character-image");
const speakerName = document.getElementById("speaker-name");
const dialogueText = document.getElementById("dialogue-text");
const choices = document.getElementById("choices");
const affectionText = document.getElementById("affection");


let charactersMet = [];
let htmlPoints = 0;
let htmlSceneIndex = 0;

let cssPoints = 0;
let cssSceneIndex = 0;

let jsPoints = 0;
let jsSceneIndex = 0;

const characterNames = {
    html: "HTML",
    css: "CSS",
    js: "JavaScript"
};

// btw note to whoever is reading this: if this works fine, just copy and paste this code for the rest of the other charas
const htmlStory = [
    {
        name: "HTML",
        image: "htmlhappy.png",
        text: "Hello! It's nice to meet you. My name is HTML. I hope you're enjoying the event!",
        next: "Continue"
    },
    {
        name: "HTML",
        image: "htmltalk.png",
        text: "Are you a student here too? I actually help organize some of the campus events!",
        next: "Continue"
    },
    {
        name: "You",
        image: "htmlhappy.png",
        text: "How do you respond?",
        options: [
            {
                text: "You seem really nice! It's cute how involved you are.",
                points: 1,
                image: "htmlshy.png"
            },
            {
                text: "Wow, sounds like a lot of work. I'd hate that...",
                points: -1,
                image: "htmlsad.png"
            }
        ]
    },
    {
        name: "HTML",
        image: "htmlconcern.png",
        text: "Sometimes I spend so much time helping everyone else that I forget to do things for myself.",
        next: "Continue"
    },
    {
        name: "You",
        image: "htmllooking.png",
        text: "What do you say?",
        options: [
            {
                text: "You deserve a break too, you know.",
                points: 1,
                image: "htmlhappy.png"
            },
            {
                text: "Well, you chose to be responsible.",
                points: -1,
                image: "htmlsad.png"
            }
        ]
    },
    {
        name: "HTML",
        image: "htmltalk.png",
        text: "So, what do you enjoy doing in your free time? I like to study... Is that boring? I also like reading manga.",
        next: "Continue"
    },
    {
        name: "You",
        image: "htmllooking.png",
        text: "What do you say?",
        options: [
            {
                text: "I don't think it's boring at all. It's great to see someone hardworking in their studies!",
                points: 1,
                image: "htmlhappy.png"
            },
            {
                text: "You should try something more fun, like going out with friends or playing games.",
                points: -1,
                image: "htmlsad.png"
            }
        ]
    },
    {
        name: "HTML",
        image: "htmlshy.png",
        text: "I've really enjoyed talking with you. Would you like to see me again?",
        options: [
            {
                text: "I'd like to go on a date with you!",
                ending: "romance"
            },
            {
                text: "I think we'd be better as friends.",
                ending: "friendship"
            }
        ]
    }
];
const cssStory = [
{
        name: "CSS",
        image: "cssannoyed.png",
        text: "Tch. Fine, whatever. I'm CSS. Let's just get this over with...",
        next: "Continue"
    },
    {
        name: "CSS",
        image: "csstalk.png",
        text: "I'm an art student. I mostly spend my time drawing or working on random designs. Not that you asked or anything...",
        next: "Continue"
    },
    {
        name: "You",
        image: "csstalk.png",
        text: " ",
        options: [
            {
                text: "I'd love to see your artwork sometime!",
                points: 1,
                image: "cssembarrass.png"
            },
            {
                text: "Oh, cool. Anyway, what else do you do?",
                points: -1,
                image: "cssannoyed.png"
            }
        ]
    },
    {
        name: "CSS",
        image: "cssannoyed.png",
        text: "Man, I didn't really wanna come. My friend made me. I didn't think I'd actually have to talk to people.",
        next: "Continue"
    },
    {
        name: "You",
        image: "cssdefault.png",
        text: " ",
        options: [
            {
                text: "It's okay. I'm a little nervous too." ,
                points: 1,
                image: "cssamused.png"
            },
            {
                text: "Wow, aren't you ray of sunshine...",
                points: -1,
                image: "cssannoyed.png"
            }
        ]
    },
    {
        name: "CSS",
        image: "csstalk.png",
        text: "Well, what do you think of this event?",
        next: "Continue"
    },
    {
        name: "You",
        image: "csstalk.png",
        text: " ",
        options: [
            {
                text: "I'm happy I got to meet you. I'd love to see you again after this.",
                image: "cssembarrass.png",
                ending: "romance"
            },
            {
                text: "Honestly, I shouldn't be here. I'm not looking for something new.",
                image: "cssannoyed.png",
                ending: "friendship"
            }
        ]
    }
];
const jsStory = [
{
        name: "JS",
        image: "jsdefault.png",
        text: "Hi, are you here for the blind date mixer too? That's so exciting!",
        next: "Continue"
    },
{
        name: "You",
        image: "jshappy.png",
        text: " ",
        options: [
            {
                text: "With you here, it really is exciting.",
                points: 1,
                image: "jshappy.png"
            },
            {
                text: "Honestly, I'm just here because my friend forced me.",
                points: -1,
                image: "jslooking.png"
            }
        ]
    },
    {
        name: "JS",
        image: "jsdefault.png",
        text: "I'm part of the student government! I help organize campus activities. There's always something to do!",
        next: "Continue"
    },
    {
        name: "You",
        image: "jslooking.png",
        text: " ",
        options: [
            {
                text: "Wow, you seem really passionate about your work!",
                points: 1,
                image: "jshappy.png"
            },
            {
                text: "Don't you ever get tired of doing so much?",
                points: -1,
                image: "jsdefault.png"
            }
        ]
    },
    {
            name: "Javascript",
            image: "jstalk.png",
            text: "Well, how are you feeling about this event?",
            options: [
            {
                text: "I'm really enjoying this. Do you want to go somewhere else?",
               ending: "romance"
            },
            {
                text: "Honestly, I'm not really feeling this. Maybe we can just be friends?",
               ending: "friendship"
            }
        ]
    }
];

startButton.addEventListener("click", function() {
    page.classList.add("inactive");
    page.inert = true;
    novel.hidden = false;
    showIntro();
});

// Intro scene before the player chooses a character
function showIntro() {
    sceneHeading.textContent = "Friday Night - The Mixer";
    characterImage.hidden = true;
    speakerName.textContent = "Narration";
    affectionText.textContent = "";
    dialogueText.textContent =
        "Your friend Ilia invited you to a college mixer to help you move on from your breakup. After you arrive, Ilia points out three people they think you should meet.";

    choices.innerHTML = "";
    addButton("Continue", showCharacterPicker);
}


// the chara options to choose from hehe I lwk would pick html :3
function showCharacterPicker() {

    novel.classList.add("character-selection");
    sceneHeading.textContent = "The Mixer";
    speakerName.textContent = "Narration";
    affectionText.textContent = "";

    characterImage.hidden = true;

    dialogueText.textContent =
        "Who will you walk over to?";

    choices.innerHTML = "";
    choices.classList.add("character-picker");

    // Character choices
    let characters = [
        {
            name: characterNames.html,
            image: "../images/htmldefault.png",
            id: "html"
        },
        {
            name: characterNames.css,
            image: "../images/cssdefault.png",
            id: "css"
        },
        {
            name: characterNames.js,
            image: "../images/jsdefault.png",
            id: "js"
        }
    ];

    characters.forEach(function(character) {

        let button = document.createElement("button");
        button.classList.add("character-choice");

        let image = document.createElement("img");
        image.src = character.image;
        image.alt = character.name;

        let name = document.createElement("span");
        name.textContent = character.name;

        button.appendChild(image);
        button.appendChild(name);

        // when you meet chara already, disable the button since u done with their chud ahh 
        if (charactersMet.includes(character.id)) {
            button.disabled = true;
            name.textContent = character.name + " (Met)";
        }

        button.addEventListener("click", function() {
            showCharacterRoute(character.id);
        });

        choices.appendChild(button);

    });

}


// Character route scenes
function showCharacterRoute(character) {

    novel.classList.remove("character-selection");
    choices.classList.remove("character-picker");

    if (character === "html") {
        htmlPoints = 0;
        htmlSceneIndex = 0;
        showHtmlScene();
        return;
    }
    if (character === "css"){
        cssPoints = 0;
        cssSceneIndex = 0;
        showcssScene();
        return;
    }
    if (character === "js"){
        jsPoints = 0;
        jsSceneIndex = 0;
        showjsScene();
        return;
    }
    choices.innerHTML = "";

    characterImage.hidden = false;
    affectionText.textContent = "";


    // Okay I'll save this part for either Finn or Riley to work on. I think like 3-4 convos is enough, just refer back the doc I sent yall
    // CSS route
  
function showHtmlScene() {
    const scene = htmlStory[htmlSceneIndex];

    sceneHeading.textContent = "Friday Night - The Mixer";
    speakerName.textContent = scene.name;
    characterImage.src = "../images/" + scene.image;
    characterImage.alt = "HTML character";
    characterImage.hidden = false;
    dialogueText.textContent = scene.text;
    affectionText.textContent = "HTML Affection: " + htmlPoints;
    choices.innerHTML = "";

    if (scene.options) {
        scene.options.forEach(function(option) {
            addButton(option.text, function() {
                if (option.points !== undefined) {
                    htmlPoints += option.points;
                }

                if (option.image) {
                    characterImage.src = "../images/" + option.image;
                }

                if (option.ending) {
                    showHtmlEnding(option.ending);
                } else {
                    htmlSceneIndex++;
                    showHtmlScene();
                }
            });
        });
        return;
    }

    addButton(scene.next, function() {
        htmlSceneIndex++;
        showHtmlScene();
    });
}
function showcssScene() {
    const scene = cssStory[cssSceneIndex];

    sceneHeading.textContent = "Friday Night - The Mixer";
    speakerName.textContent = scene.name;
    characterImage.src = "../images/" + scene.image;
    characterImage.alt = "CSS character";
    characterImage.hidden = false;
    dialogueText.textContent = scene.text;
    affectionText.textContent = "CSS Affection: " + cssPoints;
    choices.innerHTML = "";

    if (scene.options) {
        scene.options.forEach(function(option) {
            addButton(option.text, function() {
                if (option.points !== undefined) {
                    cssPoints += option.points;
                }

                if (option.image) {
                    characterImage.src = "../images/" + option.image;
                }

                if (option.ending) {
                    showcssEnding(option.ending);
                } else {
                    cssSceneIndex++;
                    showcssScene();
                }
            });
        });
        return;
    }

    addButton(scene.next, function() {
        cssSceneIndex++;
        showcssScene();
    });
}
function showjsScene() {
    const scene = jsStory[jsSceneIndex];

    sceneHeading.textContent = "Friday Night - The Mixer";
    speakerName.textContent = scene.name;
    characterImage.src = "../images/" + scene.image;
    characterImage.alt = "js character";
    characterImage.hidden = false;
    dialogueText.textContent = scene.text;
    affectionText.textContent = "JS Affection: " + jsPoints;
    choices.innerHTML = "";

    if (scene.options) {
        scene.options.forEach(function(option) {
            addButton(option.text, function() {
                if (option.points !== undefined) {
                    jsPoints += option.points;
                }

                if (option.image) {
                    characterImage.src = "../images/" + option.image;
                }

                if (option.ending) {
                    showjsEnding(option.ending);
                } else {
                    jsSceneIndex++;
                    showjsScene();
                }
            });
        });
        return;
    }

    addButton(scene.next, function() {
        jsSceneIndex++;
        showjsScene();
    });
}
function showHtmlEnding(ending) {
    const hasRomanceEnding = ending === "romance" && htmlPoints >= 2;

    speakerName.textContent = hasRomanceEnding ? "Romance Ending" : "Friendship Ending";
    characterImage.src = "../images/htmlhappy.png";
    dialogueText.textContent = hasRomanceEnding
        ? "Really? I was hoping you'd ask. I'd love to see you again."
        : "That's alright! I'm still really glad we got to meet. I hope we can stay friends.";
    affectionText.textContent = "Final HTML Affection: " + htmlPoints;
    choices.innerHTML = "";

    addButton("Return to the Mixer", function() {
        finishCharacterRoute("html");
    });
}
function showcssEnding(ending) {
    const hasRomanceEnding = ending === "romance" && cssPoints >= 2;

    speakerName.textContent = hasRomanceEnding ? "Romance Ending" : "Friendship Ending";
    characterImage.src = "../images/csshappy.png";
    dialogueText.textContent = hasRomanceEnding
        ? "H-Huh?! You actually want to see me again? ...Well, I guess I wouldn't mind."
        : "Oh. Yeah, whatever. It's not like I was expecting anything... But we can still hang out.";
    affectionText.textContent = "Final CSS Affection: " + cssPoints;
    choices.innerHTML = "";

    addButton("Return to the Mixer", function() {
        finishCharacterRoute("css");
    });
}
function showjsEnding(ending) {
    const hasRomanceEnding = ending === "romance" && jsPoints >= 2;

    speakerName.textContent = hasRomanceEnding ? "Romance Ending" : "Friendship Ending";
    characterImage.src = "../images/jshappy.png";
    dialogueText.textContent = hasRomanceEnding
        ? "WAIT, REALLY?! YES! Okay, it's a date! I already have like ten ideas for what we could do!"
        : "Aww, that's okay! I had a really fun time with you regardless.";
    affectionText.textContent = "Final JS Affection: " + jsPoints;
    choices.innerHTML = "";

    addButton("Return to the Mixer", function() {
        finishCharacterRoute("js");
    });
}


    // Temporary ending for each character route

addButton("Return to the Mixer", function() {

            // Remember that this character was met
            finishCharacterRoute(character);

        });

    };



function finishCharacterRoute(character) {
    if (!charactersMet.includes(character)) {
        charactersMet.push(character);
    }

    if (charactersMet.length === 3) {
        showFinalScene();
    } else {
        showCharacterPicker();
    }
}


// final scenes after player meets all three charas :p 
function showFinalScene() {

    sceneHeading.textContent = "Friday Night - The Mixer";

    characterImage.hidden = true;
    speakerName.textContent = "Narration";
    affectionText.textContent = "";

    dialogueText.textContent =
        "After meeting everyone at the mixer, you take a moment to think about the interesting people you've met tonight. Maybe this event wasn't such a bad idea after all...";

    choices.innerHTML = "";

    addButton("Finish", function() {

        dialogueText.textContent =
            "Thanks for playing Love Triangle!";

        choices.innerHTML = "";

    });

}


// Button function to add the stuff to the choices div
function addButton(buttonText, action) {

    let button = document.createElement("button");

    button.textContent = buttonText;

    button.addEventListener("click", action);

    choices.appendChild(button);

}

