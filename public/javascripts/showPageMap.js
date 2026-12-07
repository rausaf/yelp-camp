// mapboxgl.accessToken = mapToken;
// const map = new mapboxgl.Map({
//   container: "map",
//   style: document.querySelector("body.dark-mode")
//     ? "mapbox://styles/mapbox/dark-v11"
//     : "mapbox://styles/mapbox/light-v11",
//   center: campground.geometry.coordinates,
//   zoom: 10,
// });

// map.addControl(new mapboxgl.NavigationControl());

// new mapboxgl.Marker()
//   .setLngLat(campground.geometry.coordinates)
//   .setPopup(
//     new mapboxgl.Popup({ offset: 25 }).setHTML(
//       `<h3>${campground.title}</h3><p>${campground.location}</p>`,
//     ),
//   )
//   .addTo(map);


mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: campground.geometry.coordinates,
    zoom: 0.3,
});

map.addControl(new mapboxgl.NavigationControl());

const mapPopUp = new mapboxgl.Popup({ offset: 25 })
    .setHTML(`<h3>${campground.title}</h3><p>${campground.location}</p>`);

new mapboxgl.Marker()
    .setLngLat(campground.geometry.coordinates)
    .setPopup(mapPopUp)
    .addTo(map);
