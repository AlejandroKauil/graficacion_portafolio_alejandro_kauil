import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';


// 1. CONFIGURACIÓN INICIAL DE ESCENA (ACABADO BÁSICO / MATE)

const canvas = document.getElementById('canvass');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x162436);
scene.fog = new THREE.FogExp2(0x162436, 0.005);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
// Ubicada frente a la entrada mirando hacia el pasillo principal
camera.position.set(0, 3.2, 22);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;

// Controles con ratón (Clic izquierdo: rotar, Clic derecho: desplazar, Rueda: zoom)
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2 - 0.04;
controls.screenSpacePanning = false;
controls.panSpeed = 1.2;
controls.zoomSpeed = 1.2;
controls.target.set(0, 2.2, 8);


// 1.5 GENERADOR DE TEXTURAS PROCEDURALES

function crearTexturaPisoTecnico() {
    const cnv = document.createElement('canvas');
    cnv.width = 512;
    cnv.height = 512;
    const c = cnv.getContext('2d');

    c.fillStyle = '#334155';
    c.fillRect(0, 0, 512, 512);

    c.strokeStyle = '#1e293b';
    c.lineWidth = 6;
    c.strokeRect(0, 0, 256, 256);
    c.strokeRect(256, 0, 256, 256);
    c.strokeRect(0, 256, 256, 256);
    c.strokeRect(256, 256, 256, 256);

    c.fillStyle = '#475569';
    for (let x = 24; x < 512; x += 32) {
        for (let y = 24; y < 512; y += 32) {
            c.fillRect(x, y, 6, 6);
        }
    }

    const tex = new THREE.CanvasTexture(cnv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(20, 20);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function crearTexturaConcreto() {
    const cnv = document.createElement('canvas');
    cnv.width = 512;
    cnv.height = 512;
    const c = cnv.getContext('2d');

    c.fillStyle = '#64748b';
    c.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 4500; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const v = 90 + Math.floor(Math.random() * 35);
        c.fillStyle = `rgb(${v}, ${v + 10}, ${v + 22})`;
        c.fillRect(x, y, 3, 3);
    }

    c.strokeStyle = 'rgba(30, 41, 59, 0.4)';
    c.lineWidth = 4;
    c.strokeRect(4, 4, 504, 250);
    c.strokeRect(4, 258, 504, 250);

    const tex = new THREE.CanvasTexture(cnv);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 2);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function crearTexturaRackServidores(colorLed = '#22c55e') {
    const cnv = document.createElement('canvas');
    cnv.width = 256;
    cnv.height = 512;
    const c = cnv.getContext('2d');

    c.fillStyle = '#0f172a';
    c.fillRect(0, 0, 256, 512);

    for (let y = 16; y < 490; y += 34) {
        c.fillStyle = '#26354d';
        c.fillRect(14, y, 228, 26);

        c.fillStyle = '#090d16';
        for (let rx = 24; rx < 170; rx += 10) {
            c.fillRect(rx, y + 6, 5, 14);
        }

        c.fillStyle = colorLed;
        c.fillRect(190, y + 9, 8, 8);
        c.fillStyle = '#38bdf8';
        c.fillRect(206, y + 9, 8, 8);
        c.fillStyle = '#f59e0b';
        c.fillRect(222, y + 9, 6, 8);
    }

    const tex = new THREE.CanvasTexture(cnv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function crearTexturaPantallaSOC(titulo, lineas, acento = '#22d3ee') {
    const cnv = document.createElement('canvas');
    cnv.width = 512;
    cnv.height = 320;
    const c = cnv.getContext('2d');

    c.fillStyle = '#061124';
    c.fillRect(0, 0, 512, 320);

    c.strokeStyle = acento;
    c.lineWidth = 6;
    c.strokeRect(8, 8, 496, 304);

    c.fillStyle = acento;
    c.font = 'bold 26px Consolas, monospace';
    c.fillText(titulo, 26, 48);

    c.fillStyle = '#f1f5f9';
    c.font = '20px Consolas, monospace';
    lineas.forEach((linea, idx) => {
        c.fillText(linea, 26, 95 + idx * 38);
    });

    c.fillStyle = '#1e293b';
    c.fillRect(26, 255, 460, 26);
    c.fillStyle = acento;
    c.fillRect(26, 255, 340, 26);

    const tex = new THREE.CanvasTexture(cnv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
}

function crearLetreroModulo(texto, colorBorde = '#38bdf8', ancho = 6.4, alto = 1.3) {
    const cnv = document.createElement('canvas');
    cnv.width = 1024;
    cnv.height = 220;
    const c = cnv.getContext('2d');

    c.fillStyle = 'rgba(15, 23, 42, 0.94)';
    c.fillRect(0, 0, 1024, 220);
    c.strokeStyle = colorBorde;
    c.lineWidth = 12;
    c.strokeRect(8, 8, 1008, 204);

    c.fillStyle = '#ffffff';
    c.font = 'bold 44px "Segoe UI", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(texto, 512, 110);

    const tex = new THREE.CanvasTexture(cnv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(
        new THREE.PlaneGeometry(ancho, alto),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
}

const texPiso = crearTexturaPisoTecnico();
const texConcreto = crearTexturaConcreto();
const texRackVerde = crearTexturaRackServidores('#22c55e');
const texRackCyan = crearTexturaRackServidores('#38bdf8');


// 2. ILUMINACIÓN SUAVE Y SUELO MATE

const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
scene.add(ambientLight);

const hemiLight = new THREE.HemisphereLight(0xcbd5e1, 0x334155, 0.6);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.95);
dirLight.position.set(18, 30, 22);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
dirLight.shadow.camera.near = 0.5;
dirLight.shadow.camera.far = 90;
dirLight.shadow.bias = -0.0005;
const d = 32;
dirLight.shadow.camera.left = -d;
dirLight.shadow.camera.right = d;
dirLight.shadow.camera.top = d;
dirLight.shadow.camera.bottom = -d;
scene.add(dirLight);

const campusFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 90),
    new THREE.MeshLambertMaterial({
        map: texPiso,
        color: 0xb0bec5
    })
);
campusFloor.rotation.x = -Math.PI / 2;
campusFloor.receiveShadow = true;
scene.add(campusFloor);

const interactiveObjects = [];


// 2.5 ARQUITECTURA: ENTRADA PRINCIPAL Y PASILLOS TECHADOS

const matMuroPasillo = new THREE.MeshLambertMaterial({
    map: texConcreto,
    color: 0xcbd5e1
});

const matEstructuraOscura = new THREE.MeshLambertMaterial({
    color: 0x1e293b
});

const matCristalPasillo = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.18
});

function crearTramoPasillo(x, z, ancho, largo, rotY = 0, colorLed = 0x38bdf8) {
    const pasillo = new THREE.Group();
    pasillo.position.set(x, 0, z);
    pasillo.rotation.y = rotY;

    const altura = 4.2;

    [-ancho / 2, ancho / 2].forEach((ladoX) => {
        const zocalo = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.1, largo), matMuroPasillo);
        zocalo.position.set(ladoX, 0.55, 0);
        zocalo.castShadow = true;
        zocalo.receiveShadow = true;
        pasillo.add(zocalo);

        const cristal = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.7, largo), matCristalPasillo);
        cristal.position.set(ladoX, 2.45, 0);
        pasillo.add(cristal);

        const vigaSup = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, largo), matEstructuraOscura);
        vigaSup.position.set(ladoX, 4.0, 0);
        pasillo.add(vigaSup);

        const tiraSuelo = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.08, largo),
            new THREE.MeshBasicMaterial({ color: colorLed })
        );
        tiraSuelo.position.set(ladoX + (ladoX < 0 ? 0.16 : -0.16), 0.05, 0);
        pasillo.add(tiraSuelo);
    });

    const numVigas = Math.max(2, Math.floor(largo / 2.2));
    for (let i = 0; i <= numVigas; i++) {
        const vz = -largo / 2 + (largo / numVigas) * i;
        const travesano = new THREE.Mesh(
            new THREE.BoxGeometry(ancho + 0.4, 0.22, 0.25),
            matEstructuraOscura
        );
        travesano.position.set(0, altura, vz);
        travesano.castShadow = true;
        pasillo.add(travesano);

        const luzNeonTecho = new THREE.Mesh(
            new THREE.BoxGeometry(ancho - 0.6, 0.06, 0.08),
            new THREE.MeshBasicMaterial({ color: colorLed })
        );
        luzNeonTecho.position.set(0, altura - 0.12, vz);
        pasillo.add(luzNeonTecho);
    }

    const luzPasillo = new THREE.PointLight(colorLed, 3, 14, 1.5);
    luzPasillo.position.set(0, 3.6, 0);
    pasillo.add(luzPasillo);

    scene.add(pasillo);
}

// --- A. PÓRTICO DE ENTRADA PRINCIPAL ---
const entradaGroup = new THREE.Group();
entradaGroup.position.set(0, 0, 15);

const pilarIzq = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.2, 0.9), matEstructuraOscura);
pilarIzq.position.set(-3.2, 2.6, 0);
pilarIzq.castShadow = true;
entradaGroup.add(pilarIzq);

const pilarDer = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.2, 0.9), matEstructuraOscura);
pilarDer.position.set(3.2, 2.6, 0);
pilarDer.castShadow = true;
entradaGroup.add(pilarDer);

const dintelEntrada = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.9, 1.1), matEstructuraOscura);
dintelEntrada.position.set(0, 5.1, 0);
dintelEntrada.castShadow = true;
entradaGroup.add(dintelEntrada);

const arcoNeon = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 0.14, 1.16),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
);
arcoNeon.position.set(0, 4.65, 0);
entradaGroup.add(arcoNeon);

const letreroEntrada = crearLetreroModulo('entrada-CIBERSEGURIDAD', '#38bdf8', 7.2, 1.2);
letreroEntrada.position.set(0, 6.1, 0.3);
entradaGroup.add(letreroEntrada);

const luzEntrada = new THREE.PointLight(0x38bdf8, 4, 15, 1.5);
luzEntrada.position.set(0, 4.2, 1.5);
entradaGroup.add(luzEntrada);

scene.add(entradaGroup);

// --- B. PASILLOS CONECTADOS ---
crearTramoPasillo(0, 9.8, 5.6, 10.2, 0, 0x38bdf8);
crearTramoPasillo(0, -4.1, 4.4, 3.8, 0, 0x22d3ee);
crearTramoPasillo(-4.9, 1.0, 4.2, 4.2, Math.PI / 2, 0x38bdf8);
crearTramoPasillo(4.9, 1.0, 4.2, 4.2, Math.PI / 2, 0x10b981);


// 3. TÓTEM CENTRAL (EN EL LOBBY / DISTRIBUIDOR CENTRAL)

const canvasFicha = document.createElement('canvas');
canvasFicha.width = 1024;
canvasFicha.height = 1024;
const ctx = canvasFicha.getContext('2d');

function dibujarBaseFicha() {
    ctx.fillStyle = '#3b4d6b';
    ctx.fillRect(0, 0, 1024, 1024);

    ctx.strokeStyle = '#67e8f9';
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, 976, 976);

    ctx.fillStyle = '#67e8f9';
    ctx.font = 'bold 44px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FICHA TÉCNICA DEL PROYECTO', 512, 310);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '32px "Segoe UI", sans-serif';
    ctx.fillText('Asignatura: Graficación', 512, 420);
    ctx.fillText('Alumno(s): Miguel Alejandro Kauil Garcia', 512, 505);
    ctx.fillText('Carrera: Ing. en Sistemas Computacionales', 512, 590);
    ctx.fillText('Semestre y Grupo: 3° Semestre - Grupo B', 512, 675);
    ctx.fillText('Docente: MTI. Paloma Gongora Sabido', 512, 760);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'italic 24px "Segoe UI", sans-serif';
    ctx.fillText('Haz clic en esta placa para más información', 512, 900);
}

dibujarBaseFicha();

const texturaFicha = new THREE.CanvasTexture(canvasFicha);
texturaFicha.colorSpace = THREE.SRGBColorSpace;

const logoInst = new Image();
logoInst.src = './img/logo_institucion.jpg';
logoInst.onload = () => {
    ctx.drawImage(logoInst, 75, 60, 165, 165);
    texturaFicha.needsUpdate = true;
};

const logoCarr = new Image();
logoCarr.src = './img/logo_carrera.jpg';
logoCarr.onload = () => {
    ctx.drawImage(logoCarr, 784, 60, 165, 165);
    texturaFicha.needsUpdate = true;
};

const totemGroup = new THREE.Group();
totemGroup.position.set(0, 0, 0.5);

const frameMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 3.8, 0.25),
    new THREE.MeshLambertMaterial({ color: 0x1e293b })
);
frameMesh.position.y = 2.1;
frameMesh.castShadow = true;
totemGroup.add(frameMesh);

const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 3.5),
    new THREE.MeshBasicMaterial({ map: texturaFicha })
);
screenMesh.position.set(0, 2.1, 0.14);
screenMesh.userData = {
    title: 'EVI 3D - Campus Tecnológico',
    desc: 'Entorno Virtual Interactivo desarrollado en Three.js para la asignatura de Graficación. Integra modelado procedural, texturas dinámicas en Canvas, iluminación con sombras y modelos externos GLB.'
};
interactiveObjects.push(screenMesh);
totemGroup.add(screenMesh);

const baseTotem = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.25, 0.8),
    new THREE.MeshLambertMaterial({ color: 0x334155 })
);
baseTotem.position.y = 0.125;
baseTotem.receiveShadow = true;
totemGroup.add(baseTotem);

scene.add(totemGroup);


// 4. ESTRUCTURA DE SALAS / MÓDULOS (MATERIALES BÁSICOS / MATE)

function crearEstructuraModulo(titulo, colorAcento = 0x38bdf8, colorHexStr = '#38bdf8') {
    const grupo = new THREE.Group();

    const matPared = new THREE.MeshLambertMaterial({
        map: texConcreto,
        color: 0xcbd5e1
    });
    const matMarco = new THREE.MeshLambertMaterial({
        color: 0x26354d
    });
    const matCristal = new THREE.MeshBasicMaterial({
        color: colorAcento,
        transparent: true,
        opacity: 0.18
    });

    const piso = new THREE.Mesh(
        new THREE.BoxGeometry(10, 0.1, 10),
        new THREE.MeshLambertMaterial({
            map: texPiso,
            color: 0xb0bec5
        })
    );
    piso.position.y = 0.05;
    piso.receiveShadow = true;
    grupo.add(piso);

    const paredTrasera = new THREE.Mesh(new THREE.BoxGeometry(10, 4.2, 0.25), matPared);
    paredTrasera.position.set(0, 2.1, -4.9);
    paredTrasera.castShadow = true;
    paredTrasera.receiveShadow = true;
    grupo.add(paredTrasera);

    const paredIzq = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.2, 10), matPared);
    paredIzq.position.set(-4.9, 2.1, 0);
    paredIzq.castShadow = true;
    paredIzq.receiveShadow = true;
    grupo.add(paredIzq);

    const paredDer = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.2, 10), matPared);
    paredDer.position.set(4.9, 2.1, 0);
    paredDer.castShadow = true;
    paredDer.receiveShadow = true;
    grupo.add(paredDer);

    const matTiraColor = new THREE.MeshBasicMaterial({ color: colorAcento });

    const tiraTraseraSup = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.12, 0.08), matTiraColor);
    tiraTraseraSup.position.set(0, 3.85, -4.74);
    grupo.add(tiraTraseraSup);

    const tiraIzq = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 9.6), matTiraColor);
    tiraIzq.position.set(-4.74, 3.85, 0);
    grupo.add(tiraIzq);

    const tiraDer = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 9.6), matTiraColor);
    tiraDer.position.set(4.74, 3.85, 0);
    grupo.add(tiraDer);

    const mureteIzq = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.0, 0.25), matMarco);
    mureteIzq.position.set(-3.15, 0.5, 4.9);
    grupo.add(mureteIzq);

    const cristalIzq = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.0, 0.08), matCristal);
    cristalIzq.position.set(-3.15, 2.5, 4.9);
    grupo.add(cristalIzq);

    const mureteDer = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.0, 0.25), matMarco);
    mureteDer.position.set(3.15, 0.5, 4.9);
    grupo.add(mureteDer);

    const cristalDer = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.0, 0.08), matCristal);
    cristalDer.position.set(3.15, 2.5, 4.9);
    grupo.add(cristalDer);

    const techo = new THREE.Mesh(new THREE.BoxGeometry(10.4, 0.35, 10.4), matMarco);
    techo.position.y = 4.25;
    techo.castShadow = true;
    grupo.add(techo);

    const luzInterior = new THREE.PointLight(0xffffff, 5, 22, 1.5);
    luzInterior.position.set(0, 3.4, 0.5);
    grupo.add(luzInterior);

    const letrero = crearLetreroModulo(titulo, colorHexStr);
    letrero.position.set(0, 5.1, 4.95);
    grupo.add(letrero);

    return grupo;
}


// 5. ESTACIÓN 01: INFRAESTRUCTURA DE RED (IZQUIERDA)

const estacion1 = crearEstructuraModulo('01 - INFRAESTRUCTURA DE RED', 0x38bdf8, '#38bdf8');
estacion1.position.set(-12, 0, -4);

const panelRed = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 2.0),
    new THREE.MeshBasicMaterial({
        map: crearTexturaPantallaSOC(
            'CORE ROUTING & BGP STATUS',
            [
                '> Troncales Fibra Óptica: 100 Gbps [ACTIVO]',
                '> Latencia Backbone: 1.4 ms | Pérdida: 0.00%',
                '> VLANs Segmentadas: Producción / DMZ / IoT'
            ],
            '#38bdf8'
        )
    })
);
panelRed.position.set(0, 2.45, -4.74);
panelRed.userData = {
    title: 'Monitor de Troncales y Enrutamiento Core',
    desc: 'Supervisa el tráfico de red de alta velocidad mediante protocolos BGP y OSPF, garantizando redundancia y balanceo de carga entre subredes.'
};
interactiveObjects.push(panelRed);
estacion1.add(panelRed);

const paquetesRed = [];
for (let i = 0; i < 3; i++) {
    const rackGroup = new THREE.Group();
    rackGroup.position.set(-2.8 + i * 2.8, 0.1, -2.0);

    const infoRack = {
        title: `Rack de Telecomunicaciones 0${i + 1} (Switch L3 / Router)`,
        desc: 'Aloja conmutadores multicapa de fibra óptica y paneles de parcheo estructurado encargados de dirigir paquetes de datos hacia los servidores.'
    };

    const gabinete = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 2.9, 1.15),
        new THREE.MeshLambertMaterial({ color: 0x1e293b })
    );
    gabinete.position.y = 1.45;
    gabinete.castShadow = true;
    gabinete.receiveShadow = true;
    gabinete.userData = infoRack;
    interactiveObjects.push(gabinete);
    rackGroup.add(gabinete);

    const frontal = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 2.7),
        new THREE.MeshBasicMaterial({ map: texRackCyan })
    );
    frontal.position.set(0, 1.45, 0.58);
    frontal.userData = infoRack;
    interactiveObjects.push(frontal);
    rackGroup.add(frontal);

    estacion1.add(rackGroup);
}

const barraFibra = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 6.2, 16),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
);
barraFibra.rotation.z = Math.PI / 2;
barraFibra.position.set(0, 3.25, -2.0);
estacion1.add(barraFibra);

for (let p = 0; p < 5; p++) {
    const paquete = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    );
    paquete.position.set(-2.8 + p * 1.2, 3.25, -2.0);
    paquete.userData = { offset: p * 1.25 };
    paquetesRed.push(paquete);
    estacion1.add(paquete);
}

scene.add(estacion1);


// 6. ESTACIÓN 02: NUBE Y VIRTUALIZACIÓN (CENTRO)

const estacion2 = crearEstructuraModulo('02 - NUBE Y VIRTUALIZACIÓN', 0x22d3ee, '#22d3ee');
estacion2.position.set(0, 0, -11);

const panelNube = new THREE.Mesh(
    new THREE.PlaneGeometry(5.4, 1.9),
    new THREE.MeshBasicMaterial({
        map: crearTexturaPantallaSOC(
            'CLOUD CLUSTER & KUBERNETES',
            [
                '> Nodos Activos: 64 | Contenedores: 1,280',
                '> Replicación Multi-Zona: Sincronizada',
                '> Balanceo Elástico: Auto-Escalado ON'
            ],
            '#22d3ee'
        )
    })
);
panelNube.position.set(0, 2.45, -4.74);
panelNube.userData = {
    title: 'Monitor de Orquestación Kubernetes & Cloud',
    desc: 'Visualiza en tiempo real el estado de los nodos activos, contenedores desplegados y el balanceo elástico multi-zona.'
};
interactiveObjects.push(panelNube);
estacion2.add(panelNube);

const pedestalNube = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.65, 0.85, 32),
    new THREE.MeshLambertMaterial({ color: 0x1e293b })
);
pedestalNube.position.set(0, 0.5, 0.3);
pedestalNube.castShadow = true;
pedestalNube.receiveShadow = true;
estacion2.add(pedestalNube);

const anilloNube = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.04, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee })
);
anilloNube.rotation.x = Math.PI / 2;
anilloNube.position.set(0, 0.94, 0.3);
estacion2.add(anilloNube);

const nucleoCloudGroup = new THREE.Group();
nucleoCloudGroup.position.set(0, 2.15, 0.3);

const esferaCloud = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.65, 2),
    new THREE.MeshLambertMaterial({ color: 0x06b6d4 })
);
esferaCloud.userData = {
    title: 'Núcleo de Virtualización en la Nube',
    desc: 'Orquestador de máquinas virtuales y contenedores que distribuye el procesamiento y almacenamiento de datos en tiempo real.'
};
interactiveObjects.push(esferaCloud);
nucleoCloudGroup.add(esferaCloud);

const mallaCloud = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.82, 1),
    new THREE.MeshBasicMaterial({ color: 0x67e8f9, wireframe: true })
);
nucleoCloudGroup.add(mallaCloud);

const nodosSatelite = [];
for (let s = 0; s < 4; s++) {
    const sat = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.18, 0),
        new THREE.MeshLambertMaterial({ color: 0x38bdf8 })
    );
    sat.userData = {
        title: `Nodo Edge / Storage 0${s + 1}`,
        desc: 'Microservicio replicado en la nube encargado de disponibilidad continua y respaldo automático de bases de datos.'
    };
    interactiveObjects.push(sat);
    nodosSatelite.push(sat);
    nucleoCloudGroup.add(sat);
}
estacion2.add(nucleoCloudGroup);

[-3.6, 3.6].forEach((sideX, idx) => {
    for (let r = 0; r < 2; r++) {
        const infoServidor = {
            title: 'Clúster de Servidores Blade Cloud',
            desc: 'Infraestructura física de cómputo de alto rendimiento que soporta servicios en la nube y almacenamiento redundante RAID.'
        };

        const servidor = new THREE.Mesh(
            new THREE.BoxGeometry(1.1, 2.7, 1.3),
            new THREE.MeshLambertMaterial({ color: 0x26354d })
        );
        servidor.position.set(sideX, 1.45, -1.8 + r * 2.2);
        servidor.castShadow = true;
        servidor.userData = infoServidor;
        interactiveObjects.push(servidor);
        estacion2.add(servidor);

        const caraRack = new THREE.Mesh(
            new THREE.PlaneGeometry(1.15, 2.5),
            new THREE.MeshBasicMaterial({ map: texRackVerde })
        );
        caraRack.rotation.y = idx === 0 ? Math.PI / 2 : -Math.PI / 2;
        caraRack.position.set(sideX + (idx === 0 ? 0.56 : -0.56), 1.45, -1.8 + r * 2.2);
        caraRack.userData = infoServidor;
        interactiveObjects.push(caraRack);
        estacion2.add(caraRack);
    }
});

scene.add(estacion2);


// 7. ESTACIÓN 03: SOC Y CIBERSEGURIDAD (DERECHA)

const estacion3 = crearEstructuraModulo('03 - SOC Y CIBERSEGURIDAD', 0x10b981, '#10b981');
estacion3.position.set(12, 0, -4);

const bovedaGroup = new THREE.Group();
bovedaGroup.position.set(0, 1.85, -0.3);

const nucleoDatos = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.62, 0),
    new THREE.MeshLambertMaterial({ color: 0x10b981 })
);
nucleoDatos.userData = {
    title: 'Bóveda de Datos Cifrados (AES-256)',
    desc: 'Almacén central de información crítica protegido mediante cifrado de extremo a extremo, autenticación multifactor y políticas Zero-Trust.'
};
interactiveObjects.push(nucleoDatos);
bovedaGroup.add(nucleoDatos);

const firewallRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.05, 0.05, 16, 48),
    new THREE.MeshLambertMaterial({ color: 0x34d399 })
);
firewallRing1.userData = {
    title: 'Firewall Perimetral e IPS/IDS',
    desc: 'Sistema de detección y prevención de intrusiones que filtra paquetes maliciosos y bloquea ataques DDoS en tiempo real.'
};
interactiveObjects.push(firewallRing1);
bovedaGroup.add(firewallRing1);

const firewallRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(1.3, 0.04, 16, 48),
    new THREE.MeshLambertMaterial({ color: 0xf59e0b })
);
firewallRing2.rotation.x = Math.PI / 3;
bovedaGroup.add(firewallRing2);

estacion3.add(bovedaGroup);

const escanerLaser = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 0.06),
    new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
);
escanerLaser.position.set(0, 2.2, -0.3);
estacion3.add(escanerLaser);

const consolaSOC = new THREE.Group();
consolaSOC.position.set(0, 0.1, -3.3);

const escritorioSOC = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.85, 1.1),
    new THREE.MeshLambertMaterial({ color: 0x1e293b })
);
escritorioSOC.position.y = 0.425;
escritorioSOC.castShadow = true;
consolaSOC.add(escritorioSOC);

const datosMonitoresSOC = [
    {
        titulo: 'IDS / THREAT MONITOR',
        lineas: ['> Escaneo Heurístico: LIMPIO', '> Intentos Bloqueados: 1,420', '> Nivel de Alerta: BAJO'],
        color: '#10b981'
    },
    {
        titulo: 'FIREWALL & ZERO-TRUST',
        lineas: ['> Cifrado TLS 1.3 / AES-256', '> Certificados SSL: VÁLIDOS', '> Túneles VPN: 18 Activos'],
        color: '#38bdf8'
    },
    {
        titulo: 'SIEM LOG ANALYTICS',
        lineas: ['> Eventos/seg: 48,500', '> Integridad Hash: VERIFICADA', '> Respaldo Inmutable: OK'],
        color: '#f59e0b'
    }
];

datosMonitoresSOC.forEach((info, idx) => {
    const mx = -1.8 + idx * 1.8;
    const marco = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 0.98, 0.08),
        new THREE.MeshLambertMaterial({ color: 0x0f172a })
    );
    marco.position.set(mx, 1.4, 0);
    consolaSOC.add(marco);

    const pantalla = new THREE.Mesh(
        new THREE.PlaneGeometry(1.45, 0.88),
        new THREE.MeshBasicMaterial({ map: crearTexturaPantallaSOC(info.titulo, info.lineas, info.color) })
    );
    pantalla.position.set(mx, 1.4, 0.045);
    pantalla.userData = {
        title: `Consola SOC - ${info.titulo}`,
        desc: 'Estación de análisis continuo de seguridad informática para detección temprana de anomalías, auditoría de registros y respuesta ante incidentes.'
    };
    interactiveObjects.push(pantalla);
    consolaSOC.add(pantalla);
});

estacion3.add(consolaSOC);
scene.add(estacion3);


// 8. MODELO 3D EXTERNO (GLTFLoader) INTEGRADO EN ESTACIÓN 01

const gltfLoader = new GLTFLoader();
gltfLoader.load(
    './models/modelo_ligero.glb',
    (gltf) => {
        const modelo = gltf.scene;

        const box = new THREE.Box3().setFromObject(modelo);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const escala = 1.4 / (maxDim || 1);
        modelo.scale.setScalar(escala);

        const boxEscalado = new THREE.Box3().setFromObject(modelo);
        const center = boxEscalado.getCenter(new THREE.Vector3());

        modelo.position.set(
            -12 - center.x,
            0.1 - boxEscalado.min.y,
            2.3 - center.z
        );

        modelo.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
                child.userData = {
                    title: 'Terminal de Diagnóstico de Red (Modelo 3D GLB)',
                    desc: 'Activo 3D externo optimizado para web mediante GLTFLoader, utilizado para auditoría física de puertos y enlace de fibra.'
                };
                interactiveObjects.push(child);
            }
        });

        scene.add(modelo);
    },
    undefined,
    (error) => {
        console.error('Error al cargar modelo_ligero.glb:', error);
    }
);


// 9. INTERACCIÓN CON OBJETOS Y CONTROLES DE TECLADO (WASD + FLECHAS)

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const infoCard = document.getElementById('info-card');
const cardTitle = document.getElementById('card-title');
const cardDesc = document.getElementById('card-desc');
const closeCardBtn = document.getElementById('close-card');

if (closeCardBtn && infoCard) {
    closeCardBtn.addEventListener('click', () => {
        infoCard.style.display = 'none';
    });
}

window.addEventListener('mousemove', (event) => {
    if (event.target !== renderer.domElement) {
        document.body.style.cursor = 'default';
        return;
    }
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObjects(interactiveObjects, false);
    document.body.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
});

let modoAlertaSOC = false;
let mouseDownPos = { x: 0, y: 0 };

renderer.domElement.addEventListener('mousedown', (e) => {
    mouseDownPos = { x: e.clientX, y: e.clientY };
});

window.addEventListener('click', (event) => {
    if (event.target !== renderer.domElement) return;

    // Solo abrir tarjeta si fue un clic limpio y no un arrastre de cámara
    const dist = Math.hypot(event.clientX - mouseDownPos.x, event.clientY - mouseDownPos.y);
    if (dist > 6) return;

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(interactiveObjects, false);

    if (intersects.length > 0) {
        const obj = intersects[0].object;
        const data = obj.userData;

        if (obj === nucleoDatos || obj === firewallRing1) {
            modoAlertaSOC = !modoAlertaSOC;
            const nuevoColor = modoAlertaSOC ? 0xf59e0b : 0x10b981;
            nucleoDatos.material.color.setHex(nuevoColor);
            escanerLaser.material.color.setHex(nuevoColor);
        } else if (obj === esferaCloud) {
            esferaCloud.material.wireframe = !esferaCloud.material.wireframe;
        }

        if (infoCard && data && data.title) {
            cardTitle.textContent = data.title;
            cardDesc.textContent = data.desc;
            infoCard.style.display = 'block';
        }
    }
});

// Control de teclado: W, A, S, D y Flechas para caminar
const keys = { w: false, a: false, s: false, d: false };

window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') keys.w = true;
    if (k === 's' || e.key === 'ArrowDown') keys.s = true;
    if (k === 'a' || e.key === 'ArrowLeft') keys.a = true;
    if (k === 'd' || e.key === 'ArrowRight') keys.d = true;
});

window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') keys.w = false;
    if (k === 's' || e.key === 'ArrowDown') keys.s = false;
    if (k === 'a' || e.key === 'ArrowLeft') keys.a = false;
    if (k === 'd' || e.key === 'ArrowRight') keys.d = false;
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});


// 10. BUCLE DE ANIMACIÓN

const clock = new THREE.Clock();

function animar() {
    requestAnimationFrame(animar);

    const delta = clock.getDelta();
    const t = clock.getElapsedTime();

    paquetesRed.forEach((pkt) => {
        const recorrido = ((t * 1.8 + pkt.userData.offset) % 6.0) - 3.0;
        pkt.position.x = recorrido;
    });

    nucleoCloudGroup.position.y = 2.15 + Math.sin(t * 2.0) * 0.16;
    esferaCloud.rotation.y += 0.01;
    mallaCloud.rotation.y -= 0.014;
    mallaCloud.rotation.x += 0.006;

    nodosSatelite.forEach((sat, idx) => {
        const ang = t * 1.4 + (idx * Math.PI) / 2;
        sat.position.set(
            Math.cos(ang) * 1.35,
            Math.sin(t * 2.5 + idx) * 0.25,
            Math.sin(ang) * 1.35
        );
        sat.rotation.y += 0.03;
    });

    const velAlert = modoAlertaSOC ? 2.5 : 1.0;
    nucleoDatos.position.y = Math.sin(t * 2.2 * velAlert) * 0.14;
    nucleoDatos.rotation.y += 0.02 * velAlert;

    firewallRing1.rotation.y += 0.025 * velAlert;
    firewallRing1.rotation.x = Math.sin(t * 1.1) * 0.4;

    firewallRing2.rotation.z -= 0.02 * velAlert;
    firewallRing2.rotation.y -= 0.015 * velAlert;

    escanerLaser.position.y = 1.85 + Math.sin(t * 2.4 * velAlert) * 1.1;

    // Desplazamiento libre con W, A, S, D y Flechas
    const speed = 8.5 * delta;
    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3().crossVectors(forward, camera.up).normalize();

    if (keys.w) {
        camera.position.addScaledVector(forward, speed);
        controls.target.addScaledVector(forward, speed);
    }
    if (keys.s) {
        camera.position.addScaledVector(forward, -speed);
        controls.target.addScaledVector(forward, -speed);
    }
    if (keys.a) {
        camera.position.addScaledVector(right, -speed);
        controls.target.addScaledVector(right, -speed);
    }
    if (keys.d) {
        camera.position.addScaledVector(right, speed);
        controls.target.addScaledVector(right, speed);
    }

    controls.update();
    renderer.render(scene, camera);
}

animar();