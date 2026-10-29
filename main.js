console.log('The Zodiac Signs as Halloween Monsters');


function play_sign_sound() {
    console.log("play_sign_sound: plays the selected sign's audio clip")
} 
play_sign_sound() //plays audio clip
;


const zodiac_signs = [
     {
        name: "Aries: Frankenstein's Monster", 
        start_month: 3, 
        start_day: 21, 
        end_month: 4, 
        end_day: 19,
        sound: 'audio/frankenstein.mp3',
        image: 'images.frankenstein.png',
        description: 'Insert'
     }, 

     {
        name: "Taurus: The Mummy", 
        start_month: 4, 
        start_day: 20, 
        end_month: 5, 
        end_day: 20,
        sound: 'audio/mummy.mp3',
        image: 'images.mummy.png',
        description: 'Insert'
     }, 
        
     {
        name: "Gemini: The Werewolf", 
        start_month: 5, 
        start_day: 21, 
        end_month: 6, 
        end_day: 21,
        sound: 'audio/werewolf.mp3',
        image: 'images.werewolf.png',
        description: 'Insert'    
     }, 
        
     {
        name: "Cancer: The Witch", 
        start_month: 6, 
        start_day: 22, 
        end_month: 7, 
        end_day: 22,
        sound: 'audio/witch.mp3',
        image: 'images.witch.png',
        description: 'Insert'
     },

     {
        name: "Leo: The Vampire", 
        start_month: 7, 
        start_day: 23, 
        end_month: 8, 
        end_day: 22,
        sound: 'audio/vampire.mp3',
        image: 'images.vampire.png',
        description: 'Insert'
     },

     {
        name: "Virgo: The Ghost", 
        start_month: 8, 
        start_day: 23, 
        end_month: 9, 
        end_day: 22,
        sound: 'audio/ghost.mp3',
        image: 'images.ghost.png',
        description: 'Insert'
     },

     {
        name: "Libra: The Ghoul", 
        start_month: 9, 
        start_day: 23, 
        end_month: 10, 
        end_day: 22,
        sound: 'audio/ghoul.mp3',
        image: 'images.ghoul.png',
        description: 'Insert'
     },

     {
        name: "Scorpio: The Grim Reaper", 
        start_month: 10, 
        start_day: 23, 
        end_month: 11, 
        end_day: 21,
        sound: 'audio/grimreaper.mp3',
        image: 'images.grimreaper.png',
        description: 'Insert'
     },

     {
        name: "Sagittarius: The Demon", 
        start_month: 11, 
        start_day: 22, 
        end_month: 12, 
        end_day: 21,
        sound: 'audio/demon.mp3',
        image: 'images.demon.png',
        description: 'Insert'
     },

     {
        name: "Capricorn: The Killer Clown", 
        start_month: 12, 
        start_day: 22, 
        end_month: 1, 
        end_day: 19,
        sound: 'audio/clown.mp3',
        image: 'images.clown.png',
        description: 'Insert'
     }, 

     {
        name: "Aquarius: The Skeleton", 
        start_month: 1, 
        start_day: 20, 
        end_month: 2, 
        end_day: 18,
        sound: 'audio/skeleton.mp3',
        image: 'images.skeleton.png',
        description: 'Insert'     
     },

     {
        name: "Pisces: The Zombie", 
        start_month: 2, 
        start_day: 19, 
        end_month: 3, 
        end_day: 20,
        sound: 'audio/zombie.mp3',
        image: 'images.zombie.png',
        description: 'Insert'
     }, 

];


const signDisplay = document.querySelector('#sign-display')

for (const zodiac of zodiac_signs) {
   const signElement = document.createElement('div');
   signElement.textContent = zodiac.name;
   signElement.classList.add('zodiac');
   signDisplay.appendChild(signElement);
   
   input.value = ''
}

const date_input = document.querySelector('#date');
const outputArea = document.querySelector('#output-area')

function get_zodiac_sign(month, day) {
    for (const zodiac of zodiac_signs) {
        const in_start_month = month === zodiac.start_month && day >= zodiac.start_day;
        const in_end_month = month === zodiac.end_month && day <= zodiac.end_day


if (in_start_month || in_end_month) {
    return zodiac.name
}
    }
    return null;
}




console.log(get_zodiac_sign(6, 3)) 
console.log(get_zodiac_sign(12, 29))
console.log(get_zodiac_sign(1, 2))
console.log(get_zodiac_sign(4, 12))

// console.log(zodiac_signs.length); //12

// console.log(zodiac_signs[0]); //Aries
// console.log(zodiac_signs[1]); //Taurus
// console.log(zodiac_signs[2]); //Gemini
// console.log(zodiac_signs[3]); //Cancer
// console.log(zodiac_signs[4]); //Leo
// console.log(zodiac_signs[5]); //Virgo
// console.log(zodiac_signs[6]); //Libra
// console.log(zodiac_signs[7]); //Scorpio
// console.log(zodiac_signs[8]); //Sagittarius
// console.log(zodiac_signs[9]); //Capricorn
// console.log(zodiac_signs[10]); //Aquarius
// console.log(zodiac_signs[11]); //Pisces