let map = document.getElementById("map");

class Marker {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        this.element = document.createElement("div");
        this.element.className = "marker";
        this.element.style.left = x + "px";
        this.element.style.top = y + "px";
        this.element.style.backgroundColor = color;

        this.element.addEventListener("click",
            () => this.onClick());
    }

    onClick() {
        const info = document.getElementById("info");
        info.textContent = "Marker [" + this.color + "] at X="
            + Math.round(this.x) + ", Y=" + Math.round(this.y);
    }

    addTo(map) {
        map.appendChild(this.element);
    }

    remove() {
        this.element.remove();
    }
}

class MarkerLayer {
    constructor() {
        this.markers = [];
        this.visible = true;
    }

    addMarker(map, color) {
        const x = Math.random() * (map.offsetWidth - 20);
        const y = Math.random() * (map.offsetHeight - 20);
        const marker = new Marker(x, y, color);
        marker.addTo(map);
        this.markers.push(marker);
    }

    clearAll() {
        this.markers.forEach(m => m.remove());
        this.markers = [];
    }

    toggleVisibility() {
        this.visible = !this.visible;
        this.markers.forEach(m => {
            m.element.style.display = this.visible ? "block" : "none";
        });
        return this.visible;
    }
}

const layer = new MarkerLayer();
const info = document.getElementById("info");

document.getElementById("btnRed").addEventListener("click", function() {
    layer.addMarker(map, "red");
    info.textContent = "Red marker added.";
});

document.getElementById("btnBlue").addEventListener("click", function() {
    layer.addMarker(map, "steelblue");
    info.textContent = "Blue marker added.";
});

document.getElementById("btnGreen").addEventListener("click", function() {
    layer.addMarker(map, "green");
    info.textContent = "Green marker added.";
});

document.getElementById("btnClear").addEventListener("click", function() {
    layer.clearAll();
    info.textContent = "All markers cleared.";
});

document.getElementById("btnToggle").addEventListener("click", function() {
    const visible = layer.toggleVisibility();
    info.textContent = visible ? "Layer visible." : "Layer hidden.";
});