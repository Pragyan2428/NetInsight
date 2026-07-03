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
    // Earth Texture
    //----------------------------------

    const textureLoader = new THREE.TextureLoader();

    const earthTexture =
        textureLoader.load(
            "assets/textures/earth_atmos_2048.jpg"
        );

    const normalTexture =
        textureLoader.load(
            "assets/textures/earth_normal_2048.jpg"
        );

    const specularTexture =
        textureLoader.load(
            "assets/textures/earth_specular_2048.jpg"
        );
    //----------------------------------
    // Earth
    //----------------------------------

    const earth = new THREE.Mesh(

        new THREE.SphereGeometry(1.99, 64, 64),

        new THREE.MeshPhongMaterial({

            map: earthTexture,

            normalMap: normalTexture,

            specularMap: specularTexture,

            shininess: 15

        })

    );

    scene.add(earth);
    //----------------------------------
    // Globe
    //----------------------------------

    const globeMaterial = new THREE.ShaderMaterial({

        transparent: true,

        uniforms: {

            time: { value: 0 }

        },

        vertexShader: `

        varying vec2 vUv;

        varying vec3 vNormal;

        void main(){

            vUv = uv;

            vNormal = normalize(normalMatrix * normal);

            gl_Position =
                projectionMatrix *
                modelViewMatrix *
                vec4(position,1.0);

        }

    `,

        fragmentShader: `

        uniform float time;

        varying vec2 vUv;

        varying vec3 vNormal;

        void main(){

            float scan =
                sin(vUv.y*140.0-time*4.0)*0.5+0.5;

            float glow =
                pow(1.0-abs(vNormal.z),3.0);

            vec3 color =
                vec3(0.05,0.75,1.0);

            color += glow*0.8;

            color += scan*0.25;

            gl_FragColor =
                vec4(color,0.35);

        }

    `

    });

    const globe = new THREE.Mesh(

        new THREE.SphereGeometry(2, 64, 64),

        globeMaterial

    );

    scene.add(globe);

    //----------------------------------
    // Hex Grid Overlay
    //----------------------------------

    const grid = new THREE.Mesh(

        new THREE.SphereGeometry(2.01, 64, 64),

        new THREE.MeshBasicMaterial({

            color: 0x4FDFFF,

            wireframe: true,

            transparent: true,

            opacity: 0.06,

            blending: THREE.AdditiveBlending

        })

    );

    scene.add(grid);
    //----------------------------------
    // Atmosphere
    //----------------------------------

    const atmosphere = new THREE.Mesh(

        new THREE.SphereGeometry(2.08, 64, 64),

        new THREE.MeshBasicMaterial({

            color: 0x36BCF7,

            transparent: true,

            opacity: 0.15,

            side: THREE.BackSide

        })

    );

    scene.add(atmosphere);

    //----------------------------------
    // Outer Glow
    //----------------------------------

    const glow = new THREE.Mesh(

        new THREE.SphereGeometry(2.15, 64, 64),

        new THREE.MeshBasicMaterial({

            color: 0x00cfff,
            transparent: true,
            opacity: 0.16,
            side: THREE.BackSide

        })

    );

    scene.add(glow);
    //----------------------------------
    // Lights
    //----------------------------------

    const light1 = new THREE.PointLight(
        0xffffff,
        4
    );

    light1.position.set(5, 5, 5);

    scene.add(light1);

    const light2 = new THREE.PointLight(
        0x36BCF7,
        2
    );

    light2.position.set(-5, -5, 5);

    scene.add(light2);


    const rimLight = new THREE.DirectionalLight(
        0x66ddff,
        1.8
    );

    rimLight.position.set(-8, 3, -5);

    scene.add(rimLight);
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
    // Nebula Background
    //----------------------------------

    const nebula = new THREE.Mesh(

        new THREE.PlaneGeometry(40, 40),

        new THREE.MeshBasicMaterial({

            color: 0x0a3b6f,

            transparent: true,

            opacity: 0.18,

            depthWrite: false

        })

    );

    nebula.position.z = -20;

    scene.add(nebula);
    //----------------------------------
    // Floating Particles
    //----------------------------------

    const dustGeometry = new THREE.BufferGeometry();

    const dustVertices = [];

    for (let i = 0; i < 1200; i++) {

        dustVertices.push(

            (Math.random() - 0.5) * 16,

            (Math.random() - 0.5) * 16,

            (Math.random() - 0.5) * 16

        );

    }

    dustGeometry.setAttribute(

        "position",

        new THREE.Float32BufferAttribute(dustVertices, 3)

    );

    const dustMaterial = new THREE.PointsMaterial({

        color: 0xffffff,

        size: 0.015,

        transparent: true,

        opacity: 0.35,

        blending: THREE.AdditiveBlending,

        depthWrite: false

    });

    const dust = new THREE.Points(

        dustGeometry,

        dustMaterial

    );

    scene.add(dust);

    //----------------------------------
    // Pulse Ring
    //----------------------------------

    const ring = new THREE.Mesh(

        new THREE.RingGeometry(2.05, 2.08, 64),

        new THREE.MeshBasicMaterial({

            color: 0xffffff,
            transparent: true,
            opacity: 0.5,
            side: THREE.DoubleSide

        })

    );

    ring.rotation.x = Math.PI / 2;

    scene.add(ring);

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

        color: 0x6FEFFF,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending

    });

    const connections = [];

    const connectionLines = [];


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

            curve,

            line

        });

    }

    //----------------------------------
    // Flying Packets
    //----------------------------------

    const packets = [];
    const trails = [];
    const packetGeometry =
        new THREE.SphereGeometry(0.02, 10, 10);

    const packetMaterial = new THREE.MeshBasicMaterial({

        color: 0xffffff,

        transparent: true,

        opacity: 0.95,

        blending: THREE.AdditiveBlending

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

        // Trail

        const trailGeometry = new THREE.BufferGeometry();

        const positions = new Float32Array(60);

        trailGeometry.setAttribute(
            "position",
            new THREE.BufferAttribute(positions, 3)
        );

        const trailMaterial =
            new THREE.LineBasicMaterial({

                color: 0x00ffff,

                transparent: true,

                opacity: 0.45,

                blending: THREE.AdditiveBlending

            });

        const trail = new THREE.Line(
            trailGeometry,
            trailMaterial
        );

        trail.userData.positions = positions;

        globe.add(trail);

        trails.push(trail);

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

        // Globe rotation
        earth.rotation.y += 0.0012;
        globe.rotation.y += 0.0012;
        grid.rotation.y += 0.0018;
        grid.rotation.x += 0.00025;
        globeMaterial.uniforms.time.value += 0.02;
        globe.rotation.x =
            Math.sin(Date.now() * 0.0003) * 0.08;

        atmosphere.rotation.y += 0.002;
        glow.rotation.y += 0.0015;

        glow.material.opacity =
            0.07 +
            Math.sin(Date.now() * 0.001) * 0.02;
        grid.material.opacity =
            0.04 +
            Math.abs(Math.sin(Date.now() * 0.0015)) * 0.04;
        starField.rotation.y += 0.0003;

        nebula.rotation.z += 0.00008;

        nebula.material.opacity =
            0.15 +
            Math.sin(Date.now() * 0.00025) * 0.03;
        dust.rotation.y += 0.0006;

        dust.rotation.x += 0.0002;

        // Camera movement
        camera.position.x += (mouseX * 1.2 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 1.2 - camera.position.y) * 0.05;
        camera.lookAt(scene.position);
        globe.rotation.y +=
            (mouseX * 0.3 - globe.rotation.y) * 0.02;

        globe.rotation.x +=
            (-mouseY * 0.15 - globe.rotation.x) * 0.02;
        // Stars
        starsMaterial.opacity =
            0.55 +
            Math.abs(Math.sin(Date.now() * 0.0005)) * 0.25;


        dustMaterial.opacity =
            0.20 +
            Math.abs(Math.sin(Date.now() * 0.0008)) * 0.15;
        // Connection glow
        const time = Date.now() * 0.002;

        connectionLines.forEach((line, index) => {

            if (Math.random() < 0.01) {

                const index =
                    Math.floor(Math.random() * connections.length);

                const start =
                    nodes[Math.floor(Math.random() * nodes.length)];

                const end =
                    nodes[Math.floor(Math.random() * nodes.length)];

                const startPos = start.position.clone();

                const endPos = end.position.clone();

                const mid = startPos.clone()
                    .add(endPos)
                    .multiplyScalar(0.5);

                mid.normalize().multiplyScalar(2.8);

                const curve = new THREE.QuadraticBezierCurve3(
                    startPos,
                    mid,
                    endPos
                );

                connections[index].curve = curve;

                const pts = curve.getPoints(40);

                connections[index].line.geometry.dispose();

                connections[index].line.geometry =
                    new THREE.BufferGeometry().setFromPoints(pts);

            }
            line.material.opacity =
                0.08 +
                Math.abs(Math.sin(time + index)) * 0.35;

        });

        // Pulsing nodes
        nodes.forEach((node, i) => {

            nodeScales[i] += 0.05;

            const s =
                1 +
                Math.sin(nodeScales[i]) * 0.35;

            node.scale.set(s, s, s);

        });

        // Flying packets
        packets.forEach((packet, i) => {

            packet.userData.t += 0.003;

            if (packet.userData.t > 1)
                packet.userData.t = 0;

            packet.position.copy(
                packet.userData.curve.getPoint(packet.userData.t)
            );
            const trail = trails[i];

            const positions =
                trail.userData.positions;

            for (let j = positions.length - 3; j >= 3; j -= 3) {

                positions[j] = positions[j - 3];
                positions[j + 1] = positions[j - 2];
                positions[j + 2] = positions[j - 1];

            }

            positions[0] = packet.position.x;
            positions[1] = packet.position.y;
            positions[2] = packet.position.z;

            trail.geometry.attributes.position.needsUpdate = true;
            const pulse =
                0.8 +
                Math.abs(
                    Math.sin(Date.now() * 0.008 + packet.userData.t * 15)
                ) * 0.6;

            packet.scale.setScalar(pulse);
        });

        // Pulse ring
        ring.scale.multiplyScalar(1.003);

        ring.material.opacity *= 0.985;

        if (ring.scale.x > 1.5) {

            ring.scale.set(1, 1, 1);

            ring.material.opacity = 0.5;

        }



        const floatY =
            Math.sin(Date.now() * 0.0008) * 0.08;

        earth.position.y = floatY;
        globe.position.y = floatY;
        atmosphere.position.y = floatY;
        glow.position.y = floatY;
        grid.position.y = floatY;
        ring.position.y = floatY;

        atmosphere.position.y = globe.position.y;

        glow.position.y = globe.position.y;

        renderer.render(scene, camera);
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