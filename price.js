const api = "https://nambiardadminpanelbackend-production.up.railway.app/api/v1"

function handleMenuBar() {
    const mobileNavlinkContainer = document.getElementById("mobileNavlinkContainer");
    mobileNavlinkContainer.classList.toggle("active");
}

// Modal Functions
const modelRemoveBtn = document.getElementById("modelRemoveBtn");
const modelContainer = document.getElementById("modelContainer");

modelRemoveBtn.addEventListener("click", closeModel);
function openModel() {
    modelContainer.style.display = "block";
}
function closeModel() {
    modelContainer.style.display = "none";
}

setTimeout(openModel, 10000);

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

window.onload = () => {
    toggleBrochureDownloadForm();
};

// Form Submission Handling
const smtp_api = "https://smtp-server-sepia.vercel.app/send-email";

// const phoneNumberPattern = /^(\+\d{1,2}\s?)?(\(?\d{3}\)?[\s.-]?)?\d{3}[\s.-]?\d{4}$/;

function validateForm(name, email, number) {
    if (!name || !email || !number) {
        alert("Please fill in all required fields.");
        return false;
    }
    return true;
}

async function submitForm(name, email, number, countryCode = '') {
    const data = {
        name,
        email,
        number,
        country_code: countryCode,
        company_email: 'info@searchmyspace.in',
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
            alert("Successfully Submitted we will call you");
            return true;
        } else {
            alert("Something went wrong");
        }
    } catch (error) {
        alert("Something went wrong, please try again");
    }
    return false;
}

// Form Submission Event Listeners
document.getElementById("submitBtn_1").addEventListener("click", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name_1").value;
    const email = document.getElementById("email_1").value;
    const number = document.getElementById("number_1").value;
    const countryCode = document.getElementById("country_code_1").value;

    if (validateForm(name, email, number)) {
        submitBtn_1.innerText = "Submitting...";
        const isSuccess = await submitForm(name, email, number, countryCode);
        if (isSuccess) {
            document.getElementById("name_1").value = "";
            document.getElementById("email_1").value = "";
            document.getElementById("number_1").value = "";
            closeModel();
        }
        submitBtn_1.innerText = "Submit";
    }
});


document.getElementById("submitBtn_3").addEventListener("click", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name_3").value;
    const email = document.getElementById("email_3").value;
    const number = document.getElementById("number_3").value;

    if (validateForm(name, email, number)) {
        submitBtn_3.innerText = "Downloading..."
        const isSuccess = await submitForm(name, email, number);
        if (isSuccess) {
            document.getElementById("name_3").value = "";
            document.getElementById("email_3").value = "";
            document.getElementById("number_3").value = "";
        }
        submitBtn_3.innerText = "Download"
    }
});

document.getElementById("submitBtn_4").addEventListener("click", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name_4").value;
    const email = document.getElementById("email_4").value;
    const number = document.getElementById("number_4").value;

    if (validateForm(name, email, number)) {
        submitBtn_4.innerText = "Downloading..."
        const isSuccess = await submitForm(name, email, number);
        if (isSuccess) {
            document.getElementById("name_4").value = "";
            document.getElementById("email_4").value = "";
            document.getElementById("number_4").value = "";
        }
        submitBtn_4.innerText = "Download"
    }

});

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

function showBigDevicePriceTable() {
    const bigDevicePriceBody = document.getElementById("bigDevicePriceBody");
    priceDetails.forEach((data) => {
        const trBox = document.createElement("tr");
        const typeTd = document.createElement("td");
        typeTd.classList.add("whitespace-nowrap", "border-r", "px-3", "py-4", "font-medium", "border-black", "lato-thin");
        const areaTd = document.createElement("td");
        areaTd.classList.add("whitespace-nowrap", "border-r", "px-3", "py-4", "font-medium", "border-black", "lato-thin");
        const priceTd = document.createElement("td");
        priceTd.classList.add("whitespace-nowrap", "border-r", "px-3", "py-4", "font-medium", "border-black", "lato-thin");
        const priceSpan = document.createElement("span");
        const requestBtn = document.createElement("button");
        requestBtn.classList.add("bg-primary", "px-3", "py-1", "text-white", "rounded-sm");
        typeTd.innerText = data.type;
        areaTd.innerText = `${data.size}`;
        priceSpan.innerText = `₹ ${data.price}   `;
        requestBtn.innerText = "Request for Price Breakup";
        requestBtn.onclick = function () { openModel() }
        priceTd.appendChild(priceSpan);
        priceTd.appendChild(requestBtn);
        trBox.appendChild(typeTd);
        trBox.appendChild(areaTd);
        trBox.appendChild(priceTd);
        bigDevicePriceBody.appendChild(trBox)
    })
}

showBigDevicePriceTable();


function showSmallDevicePriceTable() {
    const smallDevicePriceBox = document.getElementById("smallDevicePriceBox");
    priceDetails.forEach((data) => {
        const priceDetailsBox = document.createElement("div");
        priceDetailsBox.classList.add("w-[100%]", "flex", "flex-col", "gap-2", "bg-gray-200", "px-10", "py-5", "text-center", "shadow-sm", "rounded-sm", "border", "border-gray-400");
        const typeBox = document.createElement("h3");
        typeBox.classList.add("text-2xl", "font-semibold", "lato-thin");
        const areaBox = document.createElement("p");
        areaBox.classList.add("lato-thin", "text-[17px]");
        const priceBox = document.createElement("h4");
        priceBox.classList.add("text-xl", "font-medium", "lato-thin");
        const requestBtn = document.createElement("button");
        requestBtn.classList.add("bg-primary", "px-3", "py-1", "text-white", "rounded-sm");
        requestBtn.innerText = "Request for Price Breakup";
        requestBtn.onclick = function () { openModel() }
        typeBox.innerText = data.type;
        areaBox.innerText = `${data.size}`;
        priceBox.innerText = `₹ ${data.price}`;
        priceDetailsBox.appendChild(typeBox);
        priceDetailsBox.appendChild(areaBox);
        priceDetailsBox.appendChild(priceBox);
        priceDetailsBox.appendChild(requestBtn);
        smallDevicePriceBox.appendChild(priceDetailsBox);
    })
};

showSmallDevicePriceTable();
