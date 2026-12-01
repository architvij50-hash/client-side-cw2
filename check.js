
// =================================
// C2R - MAIN JAVASCRIPT
// =================================


// Display countries in the dropdown
$(document).ready(function() {

    for (var i = 0; i < countries.length; i++) {

        var country = countries[i];

        $("#country").append(
            '<option value="' + country.code + '">' +
            country.flag + ' ' + country.name +
            '</option>'
        );

    }


    // Handle the search form
    $("#searchForm").submit(function(event) {

        event.preventDefault();

        var selectedCountry = $("#country").val();

        var startingPoint = $("#fromLocation").val().trim();

        var destination = $("#toLocation").val().trim();


        // Check that the user has selected a country
        if (selectedCountry === "") {

            alert("Please select a country.");

            return;

        }


        // Check that both locations are entered
        if (startingPoint === "" || destination === "") {

            alert("Please enter both locations.");

            return;

        }


        // Find the selected country
        var countryFound = false;

        for (var i = 0; i < countries.length; i++) {

            if (countries[i].code === selectedCountry) {

                countryFound = true;

                var countryName = countries[i].name;

                $("#searchResults").html(

                    '<div class="alert alert-success">' +

                    '<strong>Search details received!</strong><br>' +

                    'Country: ' + countryName + '<br>' +

                    'From: ' + startingPoint + '<br>' +

                    'To: ' + destination + '<br><br>' +

                    'The transport route directory will be connected in our next development stage.' +

                    '</div>'

                );

                break;

            }

        }


        // Display an error if the country is not found
        if (countryFound === false) {

            $("#searchResults").html(

                '<div class="alert alert-danger">' +

                'Selected country could not be found.' +

                '</div>'

            );

        }

    });

});
