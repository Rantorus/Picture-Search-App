const input = document.querySelector("#searchInput");
const form = document.querySelector("#form");
const searchButton = document.querySelector("#searcButton");
const clearButton = document.querySelector("#clearButton");
const mainCont = document.querySelector(".main-container");
const formCont = document.querySelector(".form-container");
const pictureCont = document.querySelector(".pictures-container");

runEvents();

function runEvents() {
    searchButton.addEventListener("click", search);
    clearButton.addEventListener("click", clear);

}

function search(e) {
    pictureCont.innerHTML="";
    const value = input.value.trim();
    fetch(`https://api.unsplash.com/search/photos?query=${value}`, {
        method: "GET",
        headers: {
            Authorization: "Client-ID [accessKey]"
        }
    })
        .then((res) => res.json())
        .then((data) => {
            Array.from(data.results).forEach((image) => {
                console.log(image.urls.small);
                showThePicture(image.urls.small);
            })
        })
        .catch((err) => console.log(err));
    


    e.preventDefault();

}

function showThePicture(url) {
    /*
        <div>
            <img src="" alt="">
        </div>
    */

        const div= document.createElement("div");
        div.className="card";

        const img=document.createElement("img");
        img.setAttribute("src",url);
        img.height="400";
        img.width="400"  ;
        
        div.append(img);
        pictureCont.append(div);
    
}


function clear(e) {
    input.value="";
    pictureCont.innerHTML="";

    e.preventDefault();
}

