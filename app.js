

const mobileNavlinkContainer = document.getElementById("mobileNavlinkContainer");
function handleMenuBar() {
    mobileNavlinkContainer.classList.toggle("active");
}

// Modal Functions
const modelRemoveBtn = document.getElementById("modelRemoveBtn");
const modelContainer = document.getElementById("modelContainer");

modelRemoveBtn.addEventListener("click", closeModel);
function openModel(e) {
    const formHeading = document.getElementById("formHeading");
    formHeading.innerText = e || "Enquire Now For More Details"
    modelContainer.style.display = "block";
    mobileNavlinkContainer.classList.remove("active");
}
function closeModel() {
    modelContainer.style.display = "none";
}

setTimeout(openModel, 3000);

// Toggle Brochure Download Form
const broucherDownloadContainer = document.getElementById("broucherDownloadContainer");
const costSheetDownloadContainer = document.getElementById("costSheetDownloadContainer");

const brochureArrow = document.getElementById("brochureArrow");
const costSheetArrow = document.getElementById("costSheetArrow");

function toggleBrochureDownloadForm() {
    const isActive = broucherDownloadContainer.classList.toggle("broucherActive");
    costSheetDownloadContainer.classList.remove("costSheetActive");

    // Arrow toggle
    brochureArrow.classList.toggle("fa-arrow-circle-down", isActive);
    brochureArrow.classList.toggle("fa-arrow-circle-up", !isActive);

    // Reset other arrow
    costSheetArrow.classList.remove("fa-arrow-circle-down");
    costSheetArrow.classList.add("fa-arrow-circle-up");

    mobileNavlinkContainer.classList.remove("active");
}

function toggleCostSheetDownloadForm() {
    const isActive = costSheetDownloadContainer.classList.toggle("costSheetActive");
    broucherDownloadContainer.classList.remove("broucherActive");

    // Corrected Arrow toggle (split class names!)
    costSheetArrow.classList.toggle("fa-arrow-circle-down", isActive);
    costSheetArrow.classList.toggle("fa-arrow-circle-up", !isActive);

    // Reset other arrow
    brochureArrow.classList.remove("fa-arrow-circle-down");
    brochureArrow.classList.add("fa-arrow-circle-up");

    mobileNavlinkContainer.classList.remove("active");
}

// Form Submission Handling
const smtp_api = "https://smtp-server-sepia.vercel.app/send-email";

const phoneNumberPattern = /^(\+\d{1,2}\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/;

function validateForm(name, email, number) {
    if (!name || !email || !number) {
        alert("Please fill in all required fields.");
        return false;
    }
    return true;
}

// info@searchmyspace.in

async function submitForm(name, email, number, countryCode = '') {
    const data = {
        name,
        email,
        number,
        country_code: countryCode,
        company_email: 'tanjim11alam@gmail.com',
        project_name: "Adarsh Welkin Park"
    };

    try {
        const res = await fetch(smtp_api, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        if (res.ok) {
            const responseData = await res.json();
            alert(responseData.message);
            return true;
        } else {
            alert("Something went wrong");
        }
    } catch (error) {
        console.log("error",error.message)
        alert("Something went wrong, please try again");
    }
    return false;
}

async function submitBtn1(e) {
    e.preventDefault();

    const submitBtn_1 = document.getElementById("submitBtn_1");
    const name = document.getElementById("name_1").value;
    const email = document.getElementById("email_1").value;
    const number = document.getElementById("number_1").value;
    const countryCode = document.getElementById("country_code_1").value;

    try {
        submitBtn_1.innerText = "Submitting...";
        if (validateForm(name, email, number)) {
            const isSuccess = await submitForm(name, email, number, countryCode);
            if (isSuccess) {
                document.getElementById("name_1").value = "";
                document.getElementById("email_1").value = "";
                document.getElementById("number_1").value = "";
                closeModel();
            }
        }
    } catch (error) {
        console.error("Submission error:", error);
    } finally {
        submitBtn_1.innerText = "Submit";
    }
}


async function submitBtn2(e) {
    e.preventDefault();
    const submitBtn_2 = document.getElementById("submitBtn_2");
    const name = document.getElementById("name_2").value;
    const email = document.getElementById("email_2").value;
    const number = document.getElementById("number_2").value;
    const countryCode = document.getElementById("country_code_2").value;

    try {
        submitBtn_2.innerText = "Submitting...";
        if (validateForm(name, email, number)) {
            const isSuccess = await submitForm(name, email, number, countryCode);
            if (isSuccess) {
                document.getElementById("name_2").value = "";
                document.getElementById("email_2").value = "";
                document.getElementById("number_2").value = "";
            }
        }
    } catch (error) {
        console.error("Submission error:", error);
    } finally {
        submitBtn_2.innerText = "Submit";
    }
}


async function submitBtn3(e) {
    e.preventDefault();
    const submitBtn_3 = document.getElementById("submitBtn_3");
    const name = document.getElementById("name_3").value;
    const email = document.getElementById("email_3").value;
    const number = document.getElementById("number_3").value;
    try {
        submitBtn_3.innerText = "Downloading...";
        if (validateForm(name, email, number)) {
            const isSuccess = await submitForm(name, email, number);
            if (isSuccess) {
                document.getElementById("name_3").value = "";
                document.getElementById("email_3").value = "";
                document.getElementById("number_3").value = "";
            }
        }
    } catch (error) {
        console.error("Submission error:", error);
    } finally {
        submitBtn_3.innerText = "Download";
    }
}

async function submitBtn4(e) {
    e.preventDefault();
    const submitBtn_4 = document.getElementById("submitBtn_4");
    const name = document.getElementById("name_4").value;
    const email = document.getElementById("email_4").value;
    const number = document.getElementById("number_4").value;
    try {
        submitBtn_4.innerText = "Downloading...";
        if (validateForm(name, email, number)) {
            const isSuccess = await submitForm(name, email, number);
            if (isSuccess) {
                document.getElementById("name_4").value = "";
                document.getElementById("email_4").value = "";
                document.getElementById("number_4").value = "";
            }
        }
    } catch (error) {
        console.error("Submission error:", error);
    } finally {
        submitBtn_4.innerText = "Download";
    }
}

// Handle Amenities
const amenitiesData = [
    { id: 1, name: "Gymnasium", image: "./Assist/gym.svg", alt: "Gymnasium" },
    { id: 2, name: "Swimming Pool", image: "./Assist/swm.svg", alt: "Swimming Pool" },
    { id: 3, name: "Yoga Pavilion", image: "./Assist/yoga.svg", alt: "Yoga Pavilion" },
    { id: 4, name: "Video Door Phone", image: "./Assist/videos.svg", alt: "Video Door Phone" },
    { id: 5, name: "Kids Activity Zone", image: "./Assist/kids.svg", alt: "Kids Activity Zone" },
    { id: 6, name: "Mini Theater", image: "./Assist/mine.svg", alt: "Mini Theater" },
    { id: 7, name: "Aerobics Room", image: "./Assist/tennis.svg", alt: "Tennis Court" },
    { id: 8, name: "Indoor Games Room", image: "./Assist/chess.svg", alt: "Indoor Games Room" },
    { id: 9, name: "Club House", image: "./Assist/disco-ball.svg", alt: "Club House" },
    { id: 10, name: "Dance/Music", image: "./Assist/dance.svg", alt: "Dance/Music" },
    { id: 11, name: "24/7 CCTV Monitoring", image: "./Assist/cctv.svg", alt: "24/7 CCTV Monitoring" },
    { id: 12, name: "Jogging Track", image: "./Assist/jog.svg", alt: "Jogging Track" }
];

function displayAmenities() {
    const amenitiesContainer = document.getElementById("amenitiesContainer");
    amenitiesData.forEach(data => {
        const amenitiesBox = document.createElement("div");
        amenitiesBox.className = "flex flex-col lg:w-[196px] w-[150px] h-[150px] shadow-[0_4px_10px_rgba(0,0,0,0.25)] p-2 rounded-lg hover:border border-black hover:transition-all hover:duration-300";

        const imgBox = document.createElement("div");
        imgBox.className = "w-full h-[70%] p-4";

        const img = document.createElement("img");
        img.className = "w-full h-[90%]";
        img.src = data.image;
        img.alt = data.alt;

        const name = document.createElement("p");
        name.className = "text-center h-[15%] lato-thin";
        name.innerText = data.name;

        imgBox.appendChild(img);
        amenitiesBox.appendChild(imgBox);
        amenitiesBox.appendChild(name);
        amenitiesContainer.appendChild(amenitiesBox);
    });
}

displayAmenities();

const priceDetails = [
    {
      type: "2.5 BHK",
      price: "1.38 – 1.70 Cr",
      size: "Size - 1352–1454 Sq.Ft"
    },
    {
      type: "3 BHK",
      price: "1.98 – 2.22 Cr",
      size: "Size - 1804–1906 Sq. Ft"
    },
]

  function showPrice(){
    const container = document.getElementById("price-cards");

  priceDetails.forEach((card) => {
    const cardHTML = `
      <div class="w-full bg-primary rounded-md shadow-md p-6 space-y-4 text-center flex flex-col items-center">
        <h5 class="w-full p-2 text-center border border-2 border-white text-white font-medium rounded-full">
          ${card.type}
        </h5>
        <p class="text-2xl font-bold text-white">
          ₹ ${card.price}
        </p>
        <p class="text-white font-bold">${card.size}</p>
        <button class=" text-lg bg-primary  border-l-4 border-r-4 border-white text-white w-fit py-2 px-5 font-semibold text-shadow rounded-3xl shadow-md" onclick='openModel("${card.type} Price Enquiry")'>
          Download Price Sheet
        </button>
      </div>
    `;
    container.innerHTML += cardHTML;
  });
  }

  showPrice()

  const galleryData = [
    { id: 1, image: "./Assist/galleryimg1.webp", alt: "Gallery Image 1" },
    { id: 2, image: "./Assist/galleryimg2.webp", alt: "Gallery Image 2" },
    { id: 2, image: "./Assist/galleryimg3.webp", alt: "Gallery Image 3" },
    { id: 3, image: "./Assist/galleryimg4.webp", alt: "Gallery Image 4" },
    { id: 4, image: "./Assist/galleryimg5.webp", alt: "Gallery Image 5" },
    { id: 5, image: "./Assist/galleryimg6.webp", alt: "Gallery Image 6" },
    { id: 6, image: "./Assist/galleryimg7.webp", alt: "Gallery Image 7" },
    { id: 6, image: "./Assist/galleryimg8.webp", alt: "Gallery Image 8" },
    { id: 6, image: "./Assist/galleryimg9.webp", alt: "Gallery Image 9" },
    { id: 6, image: "./Assist/galleryimg10.webp", alt: "Gallery Image 10" },
    
];

function displayGallery() {
    const galleryContainer = document.getElementById("galleryContainer");
    galleryData.forEach(data => {
        const img = document.createElement("img");
        img.classList.add("w-[220px]", "h-[150px]", "rounded-md", "transition-all", "duration-2000", "ease-in-out", "cursor-pointer", "hover:scale-105");
        img.src = data.image;
        img.alt = data.alt;
        img.addEventListener("click", () => handleGalleryModel(data.image))
        galleryContainer.appendChild(img)
    });
}

// Display gallery on page load
displayGallery();

function handleGalleryModel(currImg) {
    const galleryModelImg = document.getElementById("galleryModelImg");
    const galleryModelContainer = document.getElementById("galleryModelContainer");
    galleryModelImg.src = currImg;
    galleryModelContainer.style.display = "block";
}

function closeGalleyModal() {
    const galleryModelContainer = document.getElementById("galleryModelContainer");
    galleryModelContainer.style.display = "none";
}

let idx = 0;

function handleGalleryArrowRight() {
    if (galleryData && galleryData.length > 0) {
        console.log("Right arrow clicked");
        handleGalleryModel(galleryData[idx].image);

        idx++;
        if (idx >= galleryData.length) {
            idx = 0; // Loop back to the first image
        }
    }
}

function handleGalleryArrowLeft() {
    if (galleryData && galleryData.length > 0) {
        handleGalleryModel(galleryData[idx].image);

        idx--;
        if (idx < 0) {
            idx = galleryData.length - 1; // Loop back to the last image
        }
    }
}


const faqData = [
  {
    id: 1,
    question: "What is Adarsh Welkin Park?",
    answer: "Adarsh Welkin Park is a premium residential township by Adarsh Developers located in East Bangalore, offering spacious apartments and villas with world-class amenities amidst lush greenery."
  },
  {
    id: 2,
    question: "Where is Adarsh Welkin Park located?",
    answer: "The project is strategically located in Hoskote, East Bangalore, close to Whitefield, KR Puram, and Old Madras Road, ensuring excellent connectivity to major IT hubs and educational institutions."
  },
  {
    id: 3,
    question: "What types of homes are available in Adarsh Welkin Park?",
    answer: "Adarsh Welkin Park offers a mix of luxury villas and premium apartments, thoughtfully designed to provide comfort, privacy, and a modern lifestyle."
  },
  {
    id: 4,
    question: "Who is the builder of Adarsh Welkin Park?",
    answer: "The project is developed by Adarsh Developers, one of Bangalore’s most reputed builders known for delivering high-quality residential projects with elegant architecture."
  },
  {
    id: 5,
    question: "What are the key amenities offered at Adarsh Welkin Park?",
    answer: "The project includes a clubhouse, swimming pool, gymnasium, landscaped gardens, children’s play area, jogging track, and sports facilities — designed for a balanced lifestyle."
  },
  {
    id: 6,
    question: "Is Adarsh Welkin Park RERA approved?",
    answer: "Yes, Adarsh Welkin Park is RERA registered, ensuring transparency, timely delivery, and compliance with all government regulations."
  },
  {
    id: 7,
    question: "How well connected is Adarsh Welkin Park to the rest of Bangalore?",
    answer: "The project enjoys excellent connectivity through NH 75 and Old Madras Road, offering quick access to Whitefield, KR Puram, and major IT parks in East Bangalore."
  },
  {
    id: 8,
    question: "What is the possession date of Adarsh Welkin Park?",
    answer: "The expected possession date will be shared upon official launch, but Adarsh Developers are known for timely project completion and reliable handover schedules."
  },
  {
    id: 9,
    question: "Are there good schools and hospitals near Adarsh Welkin Park?",
    answer: "Yes, reputed institutions like New Baldwin International School, Narayana e-Techno, and MVJ Hospital are located nearby, making it ideal for families."
  },
  {
    id: 10,
    question: "Does Adarsh Welkin Park offer eco-friendly features?",
    answer: "Absolutely! The project integrates rainwater harvesting, solar lighting, waste management systems, and green open spaces for sustainable living."
  },
  {
    id: 11,
    question: "What is the price range of homes in Adarsh Welkin Park?",
    answer: "The pricing depends on the configuration and plot size. Detailed price sheets and payment plans are available upon request or through the official website."
  },
  {
    id: 12,
    question: "How can I book a home at Adarsh Welkin Park?",
    answer: "You can book a site visit or enquire online through the official Adarsh Developers website or contact their sales team directly for pricing, floor plans, and booking details."
  }
];



function showFaqData() {
    const faqContainer = document.getElementById("faqContainer");
    let faqHtml = '';

    faqData.forEach((item) => {
        faqHtml += `
        <div class="w-full shadow-md rounded-lg mb-4">
            <div class="flex justify-between items-center p-4" onclick="toggleAnswer(${item.id})">
                <h3 class="md:text-2xl text-xl  text-slate-800 font-semibold cursor-pointer">
                    ${item.question}
                </h3>
                <!-- Icon will toggle between plus and minus -->
                <i id="icon-${item.id}" class="fa fa-minus cursor-pointer"></i>
            </div>
            <!-- Initially visible -->
            <div id="answer-${item.id}" class="border-t-2 border-gray-200">
                <p class="p-4 leading-relaxed text-slate-800 text-[17px]">
                    ${item.answer}
                </p>
            </div>
        </div>
        `;
    });

    faqContainer.innerHTML = faqHtml;
}

function toggleAnswer(id) {
    const answerElement = document.getElementById(`answer-${id}`);
    const iconElement = document.getElementById(`icon-${id}`);

    if (answerElement.classList.contains("hidden")) {
        answerElement.classList.remove("hidden");
        iconElement.classList.remove("fa-plus");
        iconElement.classList.add("fa-minus");
    } else {
        answerElement.classList.add("hidden");
        iconElement.classList.remove("fa-minus");
        iconElement.classList.add("fa-plus");
    }
}
showFaqData()