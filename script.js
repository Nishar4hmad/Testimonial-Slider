const testimonials = [{
    name:  "Nishar",
    photoUrl: "https://images.unsplash.com/photo-1750535135593-3a8e5def331d?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I am thrilled with the exceptional quality of Google products and the outstanding service provided by the team. Their innovative approach and reliability truly set them apart. I highly recommend Google for anyone looking for top-notch technology solutions."
},
{
    name:  "Wahid",
    photoUrl: "https://plus.unsplash.com/premium_photo-1739786995646-480d5cfd83dc?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I am extremely satisfied with my experience using Google products. Their innovative solutions have greatly improved my productivity and efficiency. I highly recommend Google to anyone looking for top-notch technology services."
},
{
    name:  "Irshad",
    photoUrl: "https://plus.unsplash.com/premium_photo-1739206781762-6b28bac44141?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I am extremely satisfied with the quality of Google products. Their innovative solutions have truly revolutionized the way I work every day."
},
]

const imgEl = document.querySelector('img')
const textEl = document.querySelector('.paragraph')
const userName = document.querySelector('.user-name')

let index = 0;

updateDisplay()

function updateDisplay(){
    const {name ,photoUrl ,text} = testimonials[index];
    userName.innerText = name;
    imgEl.src = photoUrl;
    textEl.innerText = text;
    index++;
    if(index === testimonials.length){
        index = 0;
    }
}

setInterval(updateDisplay, 3000);
