let map = L.map('map').setView([41.311081, 69.240562], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);





let coddyIcon = L.icon({
    iconUrl: 'https://img.hhcdn.ru/employer-logo/12258604.png',

    iconSize:     [50, 50], // size of the icon
});


let marker = L.marker([41.21357266262364, 69.21458134431924], {icon : coddyIcon} ).addTo(map)
.bindPopup('Coddycamp Sergeli')
.openPopup();




let marker1 = L.marker([41.21357266262364, 69.31758134431924], {icon : coddyIcon}).addTo(map)
.bindPopup('Coddycamp Sergeli')
.openPopup();





let text = "     "