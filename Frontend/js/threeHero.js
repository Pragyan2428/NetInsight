const canvas = document.getElementById("networkCanvas");

if (canvas) {

    //----------------------------------
    // Scene
    //----------------------------------

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        canvas.clientWidth / canvas.clientHeight,
        0.1,
        1000
    );
    camera.position.z = 6;

    //----------------------------------
    // Renderer
    //----------------------------------

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(window.devicePixelRatio);

    renderer.setSize(
        canvas.clientWidth,
        canvas.clientHeight
    );

    //----------------------------------
    // Globe
    //----------------------------------

    const globe = new THREE.Mesh(

        new THREE.SphereGeometry(2, 64, 64),

        new THREE.MeshStandardMaterial({

            color: 0x36BCF7,

            wireframe: true,

            transparent: true,

            opacity: 0.35

        })

    );

    scene.add(globe);

    //----------------------------------
    // Atmosphere
    //----------------------------------

    const atmosphere = new THREE.Mesh(

        new THREE.SphereGeometry(2.08, 64, 64),

        new THREE.MeshBasicMaterial({

            color: 0x36BCF7,

            transparent: true,

            opacity: 0.08,

            side: THREE.BackSide

        })

    );

    scene.add(atmosphere);

    //----------------------------------
    // Lights
    //----------------------------------

    const light1 = new THREE.PointLight(
        0xffffff,
        2
    );

    light1.position.set(5, 5, 5);

    scene.add(light1);

    const light2 = new THREE.PointLight(
        0x36BCF7,
        1
    );

    light2.position.set(-5, -5, 5);

    scene.add(light2);

    //----------------------------------
    // Stars
    //----------------------------------

    const starsGeometry = new THREE.BufferGeometry();

    const stars = [];

    for (let i = 0; i < 4000; i++) {

        stars.push(

            (Math.random() - 0.5) * 120,

            (Math.random() - 0.5) * 120,

            (Math.random() - 0.5) * 120

        );

    }

    starsGeometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(stars, 3)

    );

    const starsMaterial = new THREE.PointsMaterial({
        color: 0x7DE8FF,
        size: 0.035,
        transparent: true,
        opacity: 0.8
    });

    const starField = new THREE.Points(
        starsGeometry,
        starsMaterial
    );

    scene.add(starField);

    //----------------------------------
    // Network Nodes
    //----------------------------------

    const nodeGeometry = new THREE.SphereGeometry(
        0.012,
        8,
        8
    );

    const nodeMaterial = new THREE.MeshBasicMaterial({

        color: 0x4FDFFF,

        transparent: true,

        opacity: 0.9

    });

    const nodes = [];

    const nodeScales = [];

    for (let i = 0; i < 100; i++) {

        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        const r = 2;

        const x = r * Math.sin(phi) * Math.cos(theta);
        const y = r * Math.sin(phi) * Math.sin(theta);
        const z = r * Math.cos(phi);

        const node = new THREE.Mesh(
            nodeGeometry,
            nodeMaterial
        );

        node.position.set(x, y, z);

        globe.add(node);

        nodes.push(node);

        nodeScales.push(Math.random() * Math.PI * 2);
    }

    //----------------------------------
    // Curved Network Connections
    //----------------------------------

    const lineMaterial = new THREE.LineBasicMaterial({

        color: 0x36BCF7,

        transparent: true,

        opacity: 0.38

    });

    const connections = [];
    
    const connectionsLines = [];
    

    for (let i = 0; i < 100; i++) {

        const start = nodes[
            Math.floor(Math.random() * nodes.length)
        ];

        const end = nodes[
            Math.floor(Math.random() * nodes.length)
        ];

        const startPos = start.position.clone();
        const endPos = end.position.clone();

        const mid = startPos.clone()
            .add(endPos)
            .multiplyScalar(0.5);

        // Lift the curve above the globe

        mid.normalize().multiplyScalar(2.8);

        const curve = new THREE.QuadraticBezierCurve3(

            startPos,

            mid,

            endPos

        );

        const points = curve.getPoints(40);

        const geometry = new THREE.BufferGeometry().setFromPoints(points);

        const line = new THREE.Line(
            geometry,
            lineMaterial.clone()
        );

        connectionLines.push(line);

        globe.add(line);

        connections.push({

            curve

        });

    }

    //----------------------------------
    // Flying Packets
    //----------------------------------

    const packets = [];

    const packetGeometry = new THREE.SphereGeometry(
        0.03,
        12,
        12
    );

    const packetMaterial = new THREE.MeshBasicMaterial({

        color: 0x00ffff

    });

    connections.forEach(connection => {

        const packet = new THREE.Mesh(

            packetGeometry,

            packetMaterial

        );

        packet.userData = {

            curve: connection.curve,

            t: Math.random()

        };

        globe.add(packet);

        packets.push(packet);

    });


    //----------------------------------
    // Mouse Movement
    //----------------------------------

    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener("mousemove", (e) => {

        mouseX = (e.clientX / window.innerWidth) - 0.5;

        mouseY = (e.clientY / window.innerHeight) - 0.5;

    });

    //----------------------------------
    // Animation
    //----------------------------------

    function animate() {

        requestAnimationFrame(animate);

        globe.rotation.y += 0.002;

        globe.rotation.x += 0.0005;

        atmosphere.rotation.y += 0.002;

        starField.rotation.y += 0.0003;

        connectionLines.forEach((line, index) => {

            line.material.opacity =
                0.2 +
                Math.sin(Date.now() * 0.002 + index) * 0.15;

        });

        nodes.forEach((node, i) => {

            nodeScales[i] += 0.05;

            const s = 1 + Math.sin(nodeScales[i]) * 0.35;

            node.scale.set(s, s, s);

        });
        //----------------------------------
        // Animate Packets
        //----------------------------------

        packets.forEach(packet => {

            packet.userData.t += 0.003;

            if (packet.userData.t > 1) {

                packet.userData.t = 0;

            }

            const pos = packet.userData.curve.getPoint(

                packet.userData.t

            );

            packet.position.copy(pos);

        });

        camera.position.x += (mouseX * 1.2 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 1.2 - camera.position.y) * 0.05;

        camera.lookAt(scene.position);

        renderer.render(scene, camera);

        starsMaterial.opacity =
            0.6 + Math.sin(Date.now() * 0.001) * 0.2;

        const ring = new THREE.Mesh(

            new THREE.RingGeometry(2.05, 2.08, 64),

            new THREE.MeshBasicMaterial({

                color: 0x00ffff,
                transparent: true,
                opacity: 0.5,
                side: THREE.DoubleSide

            })

        );

        ring.rotation.x = Math.PI / 2;

        scene.add(ring);

        ring.scale.x += 0.004;
ring.scale.y += 0.004;

ring.material.opacity -= 0.002;

if (ring.material.opacity <= 0) {

    ring.scale.set(1, 1, 1);

    ring.material.opacity = 0.5;

}
    }

    animate();

    //----------------------------------
    // Resize
    //----------------------------------

    window.addEventListener("resize", () => {

        camera.aspect =
            canvas.clientWidth /
            canvas.clientHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            canvas.clientWidth,
            canvas.clientHeight
        );

    });

}