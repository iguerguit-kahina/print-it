const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

// ... récuperer fléches+ image de HTML ...//
const arrowLeft = document.querySelector(".arrow_left");
const arrowRight = document.querySelector(".arrow_right");
const bannerImage = document.querySelector(".banner-img");
//...récuper la phrase en rajoutant # ...//
const bannerText = document.querySelector("#banner p")
//...récuper la div dots du HTML...//
const bullet = document.querySelector(".dots");

let currentIndex = 0;

//...création des bullets...//

for (let i = 0; i < slides.length; i++) {
	//...créer   la div les bullets # ...//
	const bulle = document.createElement("div");
	//...je lui donne le style deja predefini en css...//
	bulle.classList.add("dot");
	// ...Affiche la bulle dans le slider...//
	bullet.appendChild(bulle);

}
//... recuperer toutes les bulles ...//
const dots = document.querySelectorAll(".dot");

//...Activer premier départ avec critaires  du css...//
dots[0].classList.add("dot_selected")


//...Action clique fléche droite ...//

arrowRight.addEventListener("click", function () {

	console.log("clic droite");

	currentIndex++;

	if (currentIndex >= slides.length) {
		currentIndex = 0;
	}
	//...Affiche l’image et le texte correspondant au slide actuel...//
	bannerImage.src = "./assets/images/slideshow/" + slides[currentIndex].image;
	bannerText.innerHTML = slides[currentIndex].tagLine

	//...Mise à jours des bulles...//
	dots.forEach(dot => dot.classList.remove("dot_selected"));
	dots[currentIndex].classList.add("dot_selected");

});

//...Action clique fléche gauche  ...//
arrowLeft.addEventListener("click", function () {

	console.log("clic gauche");

	currentIndex--;

	if (currentIndex < 0) {
		currentIndex = slides.length - 1;
	}

	bannerImage.src = "./assets/images/slideshow/" + slides[currentIndex].image;
	bannerText.innerHTML = slides[currentIndex].tagLine

	//...Mise à jours des bulles...//
	dots.forEach(dot => dot.classList.remove("dot_selected"));
	dots[currentIndex].classList.add("dot_selected");

});