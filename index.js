// ============================================================================
// 1. DOMAIN LAYER (Vehículos)
// ============================================================================

class Vehicle {
    constructor(color, brand, model, fuelLimit = 10.0) {
        this.id = this.generateUUID();
        this.color = color;
        this.brand = brand;
        this.model = model;
        this.fuelLimit = fuelLimit;
        this.gas = 0.0; // Inicia vacío
        this._isEngineOn = false;
        this.year = new Date().getFullYear();

        // 20+ Propiedades por defecto
        this.hasGPS = false;
        this.hasAirConditioning = true;
        this.hasSunroof = false;
        this.hasLeatherSeats = false;
        this.hasBluetooth = true;
        this.hasBackupCamera = true;
        this.hasHeatedSeats = false;
        this.hasBlindSpotMonitor = false;
        this.hasLaneKeepAssist = false;
        this.hasAdaptiveCruiseControl = false;
        this.hasAppleCarPlay = true;
        this.hasAndroidAuto = true;
        this.hasWifi = false;
        this.hasTurbo = false;
        this.hasAllWheelDrive = false;
        this.hasThirdRowSeating = false;
        this.hasRoofRack = false;
        this.hasTowHitch = false;
        this.hasKeylessEntry = true;
        this.hasRemoteStart = false;
    }

    generateUUID() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    startEngine() {
        if (this._isEngineOn) {
            throw new Error("El motor ya está encendido.");
        }
        if (this.needsGas()) {
            throw new Error("No hay suficiente gasolina. Debes ir a la gasolinera.");
        }
        this._isEngineOn = true;
    }

    stopEngine() {
        if (!this._isEngineOn) {
            throw new Error("El motor ya está apagado.");
        }
        this._isEngineOn = false;
    }

    addGas() {
        if (this.gas + 0.1 <= this.fuelLimit) {
            this.gas = parseFloat((this.gas + 0.1).toFixed(2));
        } else {
            throw new Error("El tanque está lleno (Límite alcanzado).");
        }
    }

    needsGas() {
        return !(this.gas > 0);
    }

    isEngineOn() {
        return this._isEngineOn;
    }
}

// ============================================================================
// 2. PATRÓN BUILDER (Construcción fluida de atributos)
// ============================================================================

class CarBuilder {
    constructor() {
        this.reset();
    }

    reset() {
        this._brand = "Ford";
        this._model = "Mustang";
        this._color = "Red";
        this._fuelLimit = 10.0;
        this._year = new Date().getFullYear();

        // 20+ Propiedades por defecto
        this._hasGPS = false;
        this._hasAirConditioning = true;
        this._hasSunroof = false;
        this._hasLeatherSeats = false;
        this._hasBluetooth = true;
        this._hasBackupCamera = true;
        this._hasHeatedSeats = false;
        this._hasBlindSpotMonitor = false;
        this._hasLaneKeepAssist = false;
        this._hasAdaptiveCruiseControl = false;
        this._hasAppleCarPlay = true;
        this._hasAndroidAuto = true;
        this._hasWifi = false;
        this._hasTurbo = false;
        this._hasAllWheelDrive = false;
        this._hasThirdRowSeating = false;
        this._hasRoofRack = false;
        this._hasTowHitch = false;
        this._hasKeylessEntry = true;
        this._hasRemoteStart = false;
    }

    setBrand(brand) { this._brand = brand; return this; }
    setModel(model) { this._model = model; return this; }
    setColor(color) { this._color = color; return this; }
    setFuelLimit(limit) { this._fuelLimit = limit; return this; }
    setYear(year) { this._year = year; return this; }
    setGPS(val) { this._hasGPS = val; return this; }
    setAirConditioning(val) { this._hasAirConditioning = val; return this; }
    setSunroof(val) { this._hasSunroof = val; return this; }
    setLeatherSeats(val) { this._hasLeatherSeats = val; return this; }
    setBluetooth(val) { this._hasBluetooth = val; return this; }
    setBackupCamera(val) { this._hasBackupCamera = val; return this; }
    setHeatedSeats(val) { this._hasHeatedSeats = val; return this; }
    setBlindSpotMonitor(val) { this._hasBlindSpotMonitor = val; return this; }
    setLaneKeepAssist(val) { this._hasLaneKeepAssist = val; return this; }
    setAdaptiveCruiseControl(val) { this._hasAdaptiveCruiseControl = val; return this; }
    setAppleCarPlay(val) { this._hasAppleCarPlay = val; return this; }
    setAndroidAuto(val) { this._hasAndroidAuto = val; return this; }
    setWifi(val) { this._hasWifi = val; return this; }
    setTurbo(val) { this._hasTurbo = val; return this; }
    setAllWheelDrive(val) { this._hasAllWheelDrive = val; return this; }
    setThirdRowSeating(val) { this._hasThirdRowSeating = val; return this; }
    setRoofRack(val) { this._hasRoofRack = val; return this; }
    setTowHitch(val) { this._hasTowHitch = val; return this; }
    setKeylessEntry(val) { this._hasKeylessEntry = val; return this; }
    setRemoteStart(val) { this._hasRemoteStart = val; return this; }

    build() {
        const vehicle = new Vehicle(this._color, this._brand, this._model, this._fuelLimit);
        vehicle.year = this._year;
        vehicle.hasGPS = this._hasGPS;
        vehicle.hasAirConditioning = this._hasAirConditioning;
        vehicle.hasSunroof = this._hasSunroof;
        vehicle.hasLeatherSeats = this._hasLeatherSeats;
        vehicle.hasBluetooth = this._hasBluetooth;
        vehicle.hasBackupCamera = this._hasBackupCamera;
        vehicle.hasHeatedSeats = this._hasHeatedSeats;
        vehicle.hasBlindSpotMonitor = this._hasBlindSpotMonitor;
        vehicle.hasLaneKeepAssist = this._hasLaneKeepAssist;
        vehicle.hasAdaptiveCruiseControl = this._hasAdaptiveCruiseControl;
        vehicle.hasAppleCarPlay = this._hasAppleCarPlay;
        vehicle.hasAndroidAuto = this._hasAndroidAuto;
        vehicle.hasWifi = this._hasWifi;
        vehicle.hasTurbo = this._hasTurbo;
        vehicle.hasAllWheelDrive = this._hasAllWheelDrive;
        vehicle.hasThirdRowSeating = this._hasThirdRowSeating;
        vehicle.hasRoofRack = this._hasRoofRack;
        vehicle.hasTowHitch = this._hasTowHitch;
        vehicle.hasKeylessEntry = this._hasKeylessEntry;
        vehicle.hasRemoteStart = this._hasRemoteStart;
        return vehicle;
    }
}

// ============================================================================
// 3. PATRÓN FACTORY METHOD (Creación acoplada a fábricas específicas)
// ============================================================================

class Creator {
    constructor(modelKey) {
        this.modelKey = modelKey;
    }
    create() {
        throw new Error("El método create() debe ser implementado.");
    }
}

class FordMustangCreator extends Creator {
    constructor() {
        super("Mustang");
    }
    create() {
        return new CarBuilder()
            .setBrand("Ford")
            .setModel("Mustang")
            .setColor("Red")
            .setFuelLimit(10.0)
            .setGPS(false)
            .setSunroof(false)
            .setKeylessEntry(true)
            .build();
    }
}

class FordExplorerCreator extends Creator {
    constructor() {
        super("Explorer");
    }
    create() {
        return new CarBuilder()
            .setBrand("Ford")
            .setModel("Explorer")
            .setColor("Black")
            .setFuelLimit(15.0)
            .setGPS(true)
            .setSunroof(true)
            .setThirdRowSeating(true)
            .setAllWheelDrive(true)
            .build();
    }
}

class FordEscapeCreator extends Creator {
    constructor() {
        super("Escape");
    }
    create() {
        return new CarBuilder()
            .setBrand("Ford")
            .setModel("Escape")
            .setColor("Red")
            .setFuelLimit(12.0)
            .setGPS(true)
            .setAirConditioning(true)
            .setWifi(true)
            .build();
    }
}

// ============================================================================
// 4. PATRÓN REPOSITORY (Persistencia Desacoplada)
// ============================================================================

class InMemoryVehicleRepository {
    constructor() {
        this.vehicles = new Map();
    }

    getVehicles() {
        return Array.from(this.vehicles.values());
    }

    addVehicle(vehicle) {
        this.vehicles.set(vehicle.id, vehicle);
    }

    find(id) {
        return this.vehicles.get(id) || null;
    }

    remove(id) {
        this.vehicles.delete(id);
    }
}

// ============================================================================
// 5. CAPA DE PRESENTACIÓN / CONTROLADOR INTERACTIVO (HomeController homólogo)
// ============================================================================

// Instancias iniciales de dependencias (Inyección simulada)
const repository = new InMemoryVehicleRepository();
const creators = [
    new FordMustangCreator(),
    new FordExplorerCreator(),
    new FordEscapeCreator()
];

// Elementos del DOM
const btnAddMustang = document.getElementById("btn-add-mustang");
const btnAddExplorer = document.getElementById("btn-add-explorer");
const btnAddEscape = document.getElementById("btn-add-escape");
const emptyStateEl = document.getElementById("empty-state");
const vehiclesGridEl = document.getElementById("vehicles-grid");
const statTotalEl = document.getElementById("stat-total-vehicles");
const statActiveEl = document.getElementById("stat-active-engines");

// Modal de Especificaciones
const specsModal = document.getElementById("specs-modal");
const closeModalBtn = document.getElementById("close-modal");
const specsGrid = document.getElementById("specs-grid");

// Inicialización
function init() {
    setupEventListeners();
    renderUI();
}

function setupEventListeners() {
    // Botones de fábrica
    btnAddMustang.addEventListener("click", () => addVehicle("Mustang"));
    btnAddExplorer.addEventListener("click", () => addVehicle("Explorer"));
    btnAddEscape.addEventListener("click", () => addVehicle("Escape"));

    // Navegación de pestañas de documentación
    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const targetTabId = btn.getAttribute("data-tab");
            
            // Remover activos
            tabBtns.forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));

            // Activar seleccionados
            btn.classList.add("active");
            document.getElementById(targetTabId).classList.add("active");
        });
    });

    // Cerrar modal
    closeModalBtn.addEventListener("click", () => {
        specsModal.classList.remove("active");
    });

    specsModal.addEventListener("click", (e) => {
        if (e.target === specsModal) {
            specsModal.classList.remove("active");
        }
    });
}

// Acción del controlador
function addVehicle(type) {
    // Patrón Factory Method en acción
    const creator = creators.find(c => c.modelKey.toLowerCase() === type.toLowerCase());
    if (!creator) {
        alert(`Error: La fábrica para el tipo ${type} no está registrada.`);
        return;
    }

    const newVehicle = creator.create();
    repository.addVehicle(newVehicle);
    renderUI();
}

// Encender motor
function startEngine(id) {
    const vehicle = repository.find(id);
    if (vehicle) {
        try {
            vehicle.startEngine();
            renderUI();
        } catch (err) {
            showNotification(err.message, "danger");
        }
    }
}

// Apagar motor
function stopEngine(id) {
    const vehicle = repository.find(id);
    if (vehicle) {
        try {
            vehicle.stopEngine();
            renderUI();
        } catch (err) {
            showNotification(err.message, "danger");
        }
    }
}

// Repostar gasolina
function addGas(id) {
    const vehicle = repository.find(id);
    if (vehicle) {
        try {
            vehicle.addGas();
            renderUI();
        } catch (err) {
            showNotification(err.message, "warning");
        }
    }
}

// Ver propiedades del Builder
function showSpecs(id) {
    const vehicle = repository.find(id);
    if (!vehicle) return;

    specsGrid.innerHTML = "";

    // Mapeo de propiedades legibles
    const props = [
        { name: "Marca / Brand", val: vehicle.brand },
        { name: "Modelo / Model", val: vehicle.model },
        { name: "Año / Year", val: vehicle.year },
        { name: "Límite Tanque (Galones)", val: vehicle.fuelLimit },
        { name: "Color del Auto", val: vehicle.color },
        { name: "Navegador GPS", val: vehicle.hasGPS, isBool: true },
        { name: "Aire Acondicionado (AC)", val: vehicle.hasAirConditioning, isBool: true },
        { name: "Techo Corredizo (Sunroof)", val: vehicle.hasSunroof, isBool: true },
        { name: "Asientos de Cuero", val: vehicle.hasLeatherSeats, isBool: true },
        { name: "Conexión Bluetooth", val: vehicle.hasBluetooth, isBool: true },
        { name: "Cámara de Reversa", val: vehicle.hasBackupCamera, isBool: true },
        { name: "Asientos Calefactables", val: vehicle.hasHeatedSeats, isBool: true },
        { name: "Monitor de Punto Ciego", val: vehicle.hasBlindSpotMonitor, isBool: true },
        { name: "Asistencia Carril", val: vehicle.hasLaneKeepAssist, isBool: true },
        { name: "Control Crucero Adaptativo", val: vehicle.hasAdaptiveCruiseControl, isBool: true },
        { name: "Apple CarPlay", val: vehicle.hasAppleCarPlay, isBool: true },
        { name: "Android Auto", val: vehicle.hasAndroidAuto, isBool: true },
        { name: "Módulo Wi-Fi", val: vehicle.hasWifi, isBool: true },
        { name: "Motor Turbocargado", val: vehicle.hasTurbo, isBool: true },
        { name: "Tracción Integral (AWD)", val: vehicle.hasAllWheelDrive, isBool: true },
        { name: "Tercera Fila de Asientos", val: vehicle.hasThirdRowSeating, isBool: true },
        { name: "Portaequipajes de Techo", val: vehicle.hasRoofRack, isBool: true },
        { name: "Gancho de Remolque", val: vehicle.hasTowHitch, isBool: true },
        { name: "Entrada sin Llave (Keyless)", val: vehicle.hasKeylessEntry, isBool: true },
        { name: "Encendido Remoto", val: vehicle.hasRemoteStart, isBool: true }
    ];

    props.forEach(p => {
        const item = document.createElement("div");
        item.className = "spec-item";

        const nameSpan = document.createElement("span");
        nameSpan.className = "spec-name";
        nameSpan.innerText = p.name;

        const valSpan = document.createElement("span");
        if (p.isBool) {
            valSpan.className = `spec-status-val ${p.val ? 'val-enabled' : 'val-disabled'}`;
            valSpan.innerHTML = p.val ? '<i class="fa-solid fa-circle-check"></i> Activo' : '<i class="fa-solid fa-circle-xmark"></i> N/A';
        } else {
            valSpan.className = "spec-status-val";
            valSpan.innerText = p.val;
        }

        item.appendChild(nameSpan);
        item.appendChild(valSpan);
        specsGrid.appendChild(item);
    });

    specsModal.classList.add("active");
}

// Notificaciones flotantes
function showNotification(msg, type = "info") {
    const notif = document.createElement("div");
    notif.className = `notification notification-${type}`;
    
    let icon = "fa-circle-info";
    if (type === "warning") icon = "fa-triangle-exclamation";
    if (type === "danger") icon = "fa-circle-xmark";
    
    notif.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${msg}</span>`;
    document.body.appendChild(notif);

    // Fade out y remoción
    setTimeout(() => {
        notif.classList.add("fade-out");
        setTimeout(() => notif.remove(), 400);
    }, 3000);
}

// Renderizar UI
function renderUI() {
    const list = repository.getVehicles();

    // Stats
    statTotalEl.innerText = list.length;
    const activeCount = list.filter(v => v.isEngineOn()).length;
    statActiveEl.innerText = activeCount;

    if (list.length === 0) {
        emptyStateEl.style.display = "flex";
        vehiclesGridEl.style.display = "none";
        return;
    }

    emptyStateEl.style.display = "none";
    vehiclesGridEl.style.display = "grid";
    vehiclesGridEl.innerHTML = "";

    list.forEach(v => {
        const card = document.createElement("div");
        card.className = "card glass-card vehicle-card";
        
        // Color band based on vehicle model color
        const colorBand = document.createElement("div");
        colorBand.className = "vehicle-color-band";
        colorBand.style.backgroundColor = v.color.toLowerCase() === "red" ? "hsl(350, 80%, 55%)" : "hsl(0, 0%, 20%)";
        card.appendChild(colorBand);

        const body = document.createElement("div");
        body.className = "vehicle-body";

        // Header
        const header = document.createElement("div");
        header.className = "vehicle-header";
        
        const meta = document.createElement("div");
        meta.className = "vehicle-meta";
        meta.innerHTML = `<span class="vehicle-type">Ford ${v.model} (${v.year})</span>
                          <h3>${v.model}</h3>`;
        
        const statusTag = document.createElement("span");
        const isOn = v.isEngineOn();
        statusTag.className = `engine-status-tag ${isOn ? 'status-on' : 'status-off'}`;
        statusTag.innerHTML = isOn ? '<i class="fa-solid fa-circle-play"></i> ON' : '<i class="fa-solid fa-circle-stop"></i> OFF';

        header.appendChild(meta);
        header.appendChild(statusTag);
        body.appendChild(header);

        // Gas representation
        const fuelSection = document.createElement("div");
        fuelSection.className = "fuel-tank-section";
        
        const pct = (v.gas / v.fuelLimit) * 100;
        
        fuelSection.innerHTML = `
            <div class="fuel-label-row">
                <span>Combustible</span>
                <strong>${v.gas.toFixed(1)} / ${v.fuelLimit.toFixed(1)} Gal</strong>
            </div>
            <div class="fuel-progress-bg">
                <div class="fuel-progress-fill ${v.needsGas() ? 'fuel-empty' : ''}" style="width: ${pct}%"></div>
            </div>
        `;
        body.appendChild(fuelSection);

        // Spec Link (Builder proof)
        const teaser = document.createElement("div");
        teaser.className = "spec-teaser";
        teaser.innerHTML = `
            <div class="spec-teaser-left">
                <i class="fa-solid fa-screwdriver-wrench"></i>
                <span>Ver 20+ Specs por Defecto</span>
            </div>
            <i class="fa-solid fa-chevron-right arrow"></i>
        `;
        teaser.addEventListener("click", () => showSpecs(v.id));
        body.appendChild(teaser);

        // Actions
        const actions = document.createElement("div");
        actions.className = "card-actions";

        const startBtn = document.createElement("button");
        if (isOn) {
            startBtn.className = "btn btn-secondary";
            startBtn.innerHTML = '<i class="fa-solid fa-power-off"></i> Apagar';
            startBtn.addEventListener("click", () => stopEngine(v.id));
        } else {
            startBtn.className = "btn btn-primary";
            startBtn.innerHTML = '<i class="fa-solid fa-key"></i> Arrancar';
            startBtn.addEventListener("click", () => startEngine(v.id));
        }

        const gasBtn = document.createElement("button");
        gasBtn.className = "btn btn-success";
        gasBtn.innerHTML = '<i class="fa-solid fa-gas-pump"></i> Cargar';
        gasBtn.addEventListener("click", () => addGas(v.id));

        actions.appendChild(startBtn);
        actions.appendChild(gasBtn);
        body.appendChild(actions);

        card.appendChild(body);
        vehiclesGridEl.appendChild(card);
    });
}

// Iniciar aplicación
document.addEventListener("DOMContentLoaded", init);
