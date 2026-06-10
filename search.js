document.getElementById("searchBtn").addEventListener("click", function () {

    const selectedCities = [...document.querySelectorAll(".city-filter:checked")]
        .map(item => item.value);

    const selectedTypes = [...document.querySelectorAll(".property-filter:checked")]
        .map(item => item.value);

    const selectedLayouts = [...document.querySelectorAll(".type-filter:checked")]
        .map(item => item.value);

    const stationValue =
        document.querySelector(".station-filter:checked")?.value;

    const minPrice =
        parseInt(document.getElementById("priceMin").value);

    const maxPrice =
        parseInt(document.getElementById("priceMax").value);

    const houses =
        document.querySelectorAll("#houseList .property-card");

    houses.forEach(house => {

        let show = true;

        const city =
            house.dataset.quan;

        const type =
            house.dataset.type;

        const layout =
            house.dataset.layout;

        const price =
            parseInt(house.dataset.price);

        const station =
            parseInt(house.dataset.station);

        if (
            selectedCities.length &&
            !selectedCities.includes(city)
        ) {
            show = false;
        }

        if (
            selectedTypes.length &&
            !selectedTypes.includes(type)
        ) {
            show = false;
        }

        if (
            selectedLayouts.length &&
            !selectedLayouts.includes(layout)
        ) {
            show = false;
        }

        if (
            price < minPrice ||
            price > maxPrice
        ) {
            show = false;
        }

        if (stationValue === "5min" && station > 5)
            show = false;

        if (stationValue === "10min" && station > 10)
            show = false;

        if (stationValue === "15min" && station > 15)
            show = false;
if (stationValue === "20min" && station > 20)
            show = false;

        house.style.display =
            show ? "flex" : "none";

    });

});
document.getElementById("searchBtn").addEventListener("click", function(){

    document.getElementById("houseList").style.display = "grid";

    // code lọc ở đây

});
