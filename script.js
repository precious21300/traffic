/* =====================================================
   SMARTFLOW TRAFFIC MANAGEMENT
   ===================================================== */


/* ================= NAVIGATION ================= */

// Scroll to customer form
function scrollToCustomerForm() {

    const form =
        document.getElementById("customer-info");

    form.scrollIntoView({
        behavior: "smooth"
    });
}


/* ================= PROFILE PICTURE ================= */

const photoInput =
    document.getElementById("photoInput");

const profilePicture =
    document.getElementById("profilePicture");


if (photoInput) {

    photoInput.addEventListener(
        "change",
        function () {

            const file = this.files[0];

            if (!file) {
                return;
            }

            const reader =
                new FileReader();

            reader.onload =
                function (event) {

                    profilePicture.src =
                        event.target.result;
                };

            reader.readAsDataURL(file);
        }
    );
}


/* ================= CUSTOMER SUBMISSION ================= */

function submitCustomerInfo() {

    const name =
        document.getElementById("customerName")
        .value
        .trim();

    const phone =
        document.getElementById("customerPhone")
        .value
        .trim();

    const traffic =
        document.getElementById("trafficReport")
        .value
        .trim();

    const road =
        document.getElementById("roadName")
        .value
        .trim();


    /* Validate name */

    if (name === "") {

        alert(
            "Please enter your full name."
        );

        document
            .getElementById("customerName")
            .focus();

        return;
    }


    /* Validate phone */

    if (phone === "") {

        alert(
            "Please enter your phone number."
        );

        document
            .getElementById("customerPhone")
            .focus();

        return;
    }


    /* Validate traffic report */

    if (traffic === "") {

        alert(
            "Please describe the traffic situation."
        );

        document
            .getElementById("trafficReport")
            .focus();

        return;
    }


    /* Validate road */

    if (road === "") {

        alert(
            "Please enter the road or area."
        );

        document
            .getElementById("roadName")
            .focus();

        return;
    }


    /* ================= DISPLAY OUTPUT ================= */

    document.getElementById(
        "outputName"
    ).textContent = name;


    document.getElementById(
        "outputPhone"
    ).textContent = phone;


    document.getElementById(
        "outputTraffic"
    ).textContent = traffic;


    document.getElementById(
        "outputRoad"
    ).textContent = road;


    /* Get location */

    const locationText =
        document.getElementById(
            "locationResult"
        ).textContent.trim();


    if (
        locationText !== "" &&
        !locationText.includes(
            "Click below"
        )
    ) {

        document.getElementById(
            "outputLocation"
        ).textContent =
            locationText;

    } else {

        document.getElementById(
            "outputLocation"
        ).textContent =
            "Location was not detected.";
    }


    /* ================= SHOW PROJECT OUTPUT ================= */

    const projectOutput =
        document.getElementById(
            "projectOutput"
        );


    projectOutput.style.display =
        "block";


    /* Scroll to generated result */

    setTimeout(function () {

        projectOutput.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 200);


    /* Update profile name */

    document.getElementById(
        "profileName"
    ).textContent = name;


    /* Success notification */

    alert(
        "Your information has been submitted successfully!"
    );
}


/* ================= LOCATION ================= */

function getLocation() {

    const locationResult =
        document.getElementById(
            "locationResult"
        );


    if (!navigator.geolocation) {

        locationResult.textContent =
            "Geolocation is not supported by your browser.";

        return;
    }


    locationResult.textContent =
        "📍 Detecting your location...";


    navigator.geolocation.getCurrentPosition(

        function (position) {

            const latitude =
                position.coords.latitude;

            const longitude =
                position.coords.longitude;


            locationResult.innerHTML =
                `
                Latitude:
                ${latitude.toFixed(5)}
                <br>

                Longitude:
                ${longitude.toFixed(5)}
                `;

        },


        function (error) {

            if (error.code === 1) {

                locationResult.textContent =
                    "Location permission was denied.";

            } else {

                locationResult.textContent =
                    "Unable to detect your location.";
            }

        },

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}


/* ================= TRAFFIC REPORT