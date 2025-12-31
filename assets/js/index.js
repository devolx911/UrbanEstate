const homeSection = document.getElementById("home-section");

const availableHome = [
    {
    id: "jfroefnioqe",
    homeImage: "assets/images/Rectangle 2560 (7).png",
    price: "1,99,000",
    bath: 2,
    bed: 4,
    homeLocation: "Ave, San Francisco, CA 94122"
    },
    {
    id: "relkfgrjeorj",
    homeImage: "assets/images/Rectangle 2560 (1).png",
    price: "179,000",
    bath: 3,
    bed: 4,
    homeLocation: "S Cullen St, Rensseleer, Ca 47978"
    },
    {
    id: "opretireqtkg",
    homeImage: "assets/images/Rectangle 2560.png",
    price: "499,900",
    bath: 2,
    bed: 4,
    homeLocation: "Old state Road 3 Latto, CA 46763"
    },
    {
    id: "ioqrfet",
    homeImage: "assets/images/Rectangle 2560 (2).png",
    price: "599,900",
    bath: 3,
    bed: 4,
    homeLocation: "Upper Previtali Rd, Jackson 95642"
    },
    {
    id: "operqpieto",
    homeImage: "assets/images/Rectangle 2560 (3).png",
    price: "499,900",
    bath: 3,
    bed: 6,
    homeLocation: "Ave San Francisco cA 49595"
    },
    {
    id: "eiowqrjhgth",
    homeImage: "assets/images/Rectangle 2560 (4).png",
    price: "499,900",
    bath: 2,
    bed: 3,
    homeLocation: "431 E Mytlse Ave, Ca 456605"
    },
    {
    id: "qritrtth",
    homeImage: "assets/images/Rectangle 2560 (6).png",
    price: "499,900",
    bath: 2,
    bed: 3,
    homeLocation: "431 E Mytlse Ave, Ca 456605"
    },
    {
    id: "tqpotriffre",
    homeImage: "assets/images/Rectangle 2560 (5).png",
    price: "599,900",
    bath: 3,
    bed: 4,
    homeLocation: "140 oxford Beverly Shores, CA 46301"
    }
]
function displayHouse(){
    return (homeSection.innerHTML= availableHome.map((x)=>{
        let{id,homeImage,price,bath,bed,homeLocation}=x;
        return`
        <div class="home">
            <div class="home-image">
                <img src="${homeImage}" alt="house photo">
            </div>
            <div class="price-container">
                <h2>$ ${price}</h2>
            </div>
            <div class="home-info">
                <div class="info">
                    <img src="assets/images/icon/bed 2.svg" alt="bath-ico">
                    <span>${bath}</span>
                </div>
                <div class="info">
                    <img src="assets/images/icon/Vector.svg" alt="bed-icon">
                    <span>${bed}</span>
                </div>
            </div>
            <div class="location">
                <p>${homeLocation}</p>
            </div>
        </div>
    `
    }).join(""));
}
displayHouse();

const openBtn = document.getElementById("mobile");
const navbar = document.querySelector("nav ul");
const closeBtn = document.querySelector("#cancelIcon")
openBtn.addEventListener("click", function(){
    navbar.classList.add("open")
})
closeBtn.addEventListener("click", function(){
    navbar.classList.remove("open")
})